import { type UIMessage, convertToModelMessages, streamText, stepCountIs } from "ai";
import { cookies } from "next/headers";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createMoonshotAI } from "@ai-sdk/moonshotai";
import { DESIGNER_SYSTEM_PROMPT } from "@/lib/designer-system-prompt";

type DesignerModelTier = "fast" | "quality" | "budget" | "kimi";

function getModel(tier: DesignerModelTier, apiKey?: string) {
  switch (tier) {
    case "fast": {
      const provider = apiKey
        ? createAnthropic({ apiKey })
        : createAnthropic({});
      return provider("claude-haiku-4-5-20251001");
    }
    case "quality": {
      const provider = apiKey
        ? createAnthropic({ apiKey })
        : createAnthropic({});
      return provider("claude-sonnet-4-6-20250514");
    }
    case "budget": {
      const provider = apiKey
        ? createGoogleGenerativeAI({ apiKey })
        : createGoogleGenerativeAI({});
      return provider("gemini-2.0-flash");
    }
    case "kimi": {
      const key = apiKey ?? process.env.MOONSHOT_API_KEY ?? "";
      const provider = createMoonshotAI({ apiKey: key });
      return provider("kimi-k2.5");
    }
    default: {
      const provider = apiKey
        ? createAnthropic({ apiKey })
        : createAnthropic({});
      return provider("claude-haiku-4-5-20251001");
    }
  }
}

export async function POST(req: Request) {
  const payload = (await req.json()) as {
    messages?: UIMessage[];
    modelTier?: DesignerModelTier;
  };

  const messages = Array.isArray(payload.messages)
    ? payload.messages
    : undefined;

  if (!messages) {
    return Response.json(
      { error: "messages must be an array." },
      { status: 400 },
    );
  }

  const tier: DesignerModelTier = payload.modelTier ?? "fast";

  // Read user API key from cookie if no global env key
  const jar = await cookies();
  const userApiKey = jar.get("user-api-key")?.value;

  const hasGlobalKey = !!(
    process.env.OPENAI_API_KEY ||
    process.env.ANTHROPIC_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
    process.env.MOONSHOT_API_KEY
  );

  if (!hasGlobalKey && !userApiKey) {
    return Response.json(
      { error: "No API key configured. Please add your API key in settings." },
      { status: 401 },
    );
  }

  const effectiveKey = hasGlobalKey ? undefined : userApiKey;
  const model = getModel(tier, effectiveKey);

  // The Anthropic provider only accepts "application/pdf", "text/plain", and
  // image/* as file types — anything else (text/markdown, text/csv, empty
  // string, application/octet-stream, etc.) throws
  // UnsupportedFunctionalityError.  We must rewrite BOTH part.mediaType AND
  // the MIME type embedded in the data: URL, because the AI SDK's
  // convertToLanguageModelV3DataContent extracts the MIME from the data URL
  // and uses it in preference to part.mediaType.
  const rawModelMessages = await convertToModelMessages(messages);

  const isSupportedMime = (mt: string) =>
    mt === "application/pdf" || mt === "text/plain" || mt.startsWith("image/");

  // Rewrite the MIME type inside a data: URL to text/plain
  const rewriteDataUrl = (url: string): string => {
    // data:<mediaType>;base64,<content>
    const match = url.match(/^data:([^;,]+)(;.*)?,([\s\S]*)$/);
    if (!match) return url;
    const [, mime, params = "", content] = match;
    if (isSupportedMime(mime)) return url;
    return `data:text/plain${params},${content}`;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const normalizeContent = (part: any) => {
    if (part?.type !== "file") return part;
    const mt: string = part.mediaType ?? "";
    if (isSupportedMime(mt)) return part;
    return {
      ...part,
      mediaType: "text/plain",
      // Also rewrite the data URL so the SDK doesn't re-extract the old MIME
      ...(typeof part.data === "string" ? { data: rewriteDataUrl(part.data) } : {}),
    };
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const modelMessages = rawModelMessages.map((msg: any) => ({
    ...msg,
    ...(Array.isArray(msg.content)
      ? { content: msg.content.map(normalizeContent) }
      : {}),
  }));

  // Prompt caching: cache the system prompt on Anthropic models (not Gemini budget tier or Kimi).
  // The system prompt is ~8K tokens and static — caching it saves tokens and latency
  // on every subsequent message in a conversation.
  const isAnthropicModel = tier !== "budget" && tier !== "kimi";

  const result = streamText({
    system: DESIGNER_SYSTEM_PROMPT,
    model,
    messages: modelMessages,
    stopWhen: stepCountIs(50),
    ...(isAnthropicModel && {
      providerOptions: {
        anthropic: {
          cacheControl: { type: "ephemeral" },
        },
      },
    }),
  });

  return result.toUIMessageStreamResponse({
    sendReasoning: true,
    generateMessageId: () => crypto.randomUUID(),
  });
}
