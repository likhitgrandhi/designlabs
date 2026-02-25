"use client";

import Image from "next/image";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import {
  useAISDKRuntime,
  AssistantChatTransport,
} from "@assistant-ui/react-ai-sdk";
import { useChat } from "@ai-sdk/react";
import { type UIMessage } from "ai";
import { generateId } from "ai";
import { DesignerThread } from "./designer-thread";
import { PreviewPanel } from "./preview-panel";
import { useEffect, useRef, useState } from "react";
import type { AttachmentAdapter } from "@assistant-ui/react";

type DesignerModelTier = "fast" | "quality" | "budget" | "kimi";

const MODEL_TIER_LABELS: Record<DesignerModelTier, string> = {
  fast: "Haiku (Fast)",
  quality: "Sonnet 4.6 (Quality)",
  budget: "Flash (Budget)",
  kimi: "Kimi 2.5",
};

const EMPTY_MESSAGES: UIMessage[] = [];

const getFileDataURL = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });

// Accept all file types — the server normalizes unsupported MIME types to
// text/plain before forwarding to the model provider.
const designerAttachmentAdapter: AttachmentAdapter = {
  accept: "*/*",
  async add({ file }) {
    return {
      id: generateId(),
      type: file.type.startsWith("image/") ? "image" : "file",
      name: file.name,
      file,
      contentType: file.type || "application/octet-stream",
      content: [],
      status: { type: "requires-action", reason: "composer-send" },
    };
  },
  async send(attachment) {
    return {
      ...attachment,
      status: { type: "complete" },
      content: [
        {
          type: "file",
          mimeType: attachment.contentType,
          filename: attachment.name,
          data: await getFileDataURL(attachment.file),
        },
      ],
    };
  },
  async remove() {},
};

/**
 * Extract the last complete code block from assistant messages.
 * Looks for ```tsx or ```jsx fenced blocks.
 */
function extractLatestCode(messages: UIMessage[]): string | null {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (msg.role !== "assistant") continue;

    for (const part of msg.parts ?? []) {
      if (part.type !== "text" || !("text" in part)) continue;
      const text = part.text;

      // Match fenced code blocks (tsx/jsx/ts/js or unspecified)
      const codeBlockRegex =
        /```(?:tsx|jsx|ts|js|typescript|javascript)?\s*\n([\s\S]*?)```/g;
      let lastMatch: string | null = null;
      let match: RegExpExecArray | null;

      while ((match = codeBlockRegex.exec(text)) !== null) {
        const code = match[1].trim();
        // Only take blocks that look like React components
        if (
          code.includes("export default") ||
          code.includes("export function") ||
          code.includes("function App") ||
          code.includes("const App")
        ) {
          lastMatch = code;
        }
      }

      if (lastMatch) return lastMatch;
    }
  }
  return null;
}

/**
 * Extract partial (in-progress) code from the currently streaming assistant message.
 * Returns the content inside the last opened code fence, even if not yet closed.
 */
function extractStreamingCode(messages: UIMessage[]): string | null {
  // Only look at the last assistant message
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (msg.role !== "assistant") continue;

    for (const part of msg.parts ?? []) {
      if (part.type !== "text" || !("text" in part)) continue;
      const text = part.text;

      // First try to extract complete code blocks
      const completeRegex =
        /```(?:tsx|jsx|ts|js|typescript|javascript)?\s*\n([\s\S]*?)```/g;
      let lastComplete: string | null = null;
      let match: RegExpExecArray | null;
      while ((match = completeRegex.exec(text)) !== null) {
        const code = match[1].trim();
        if (
          code.includes("export default") ||
          code.includes("export function") ||
          code.includes("function App") ||
          code.includes("const App")
        ) {
          lastComplete = code;
        }
      }
      if (lastComplete) return lastComplete;

      // Then try partial (unclosed) code block
      const partialMatch = text.match(
        /```(?:tsx|jsx|ts|js|typescript|javascript)?\s*\n([\s\S]*)$/,
      );
      if (partialMatch) {
        const partial = partialMatch[1];
        // Only surface if it looks like a component is being written
        if (
          partial.includes("export") ||
          partial.includes("function") ||
          partial.includes("const ") ||
          partial.includes("import ")
        ) {
          return partial;
        }
      }
    }
    break; // Only the last assistant message for streaming
  }
  return null;
}

export function DesignerAssistant() {
  const [modelTier, setModelTier] = useState<DesignerModelTier>("fast");
  const modelTierRef = useRef(modelTier);
  modelTierRef.current = modelTier;

  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [streamingCode, setStreamingCode] = useState<string | null>(null);

  const chat = useChat<UIMessage>({
    id: "designer",
    transport: new AssistantChatTransport({
      api: "/api/designer-chat",
      prepareSendMessagesRequest: async (options) => {
        return {
          body: {
            ...options.body,
            messages: options.messages,
            modelTier: modelTierRef.current,
          },
        };
      },
    }),
    messages: EMPTY_MESSAGES,
    onFinish: () => {
      // Extract code after each assistant response
    },
  });

  const isStreaming = chat.status === "streaming";

  // While streaming, surface the partial code to the right pane in real-time
  useEffect(() => {
    if (isStreaming) {
      const code = extractStreamingCode(chat.messages);
      if (code) setStreamingCode(code);
    } else {
      setStreamingCode(null);
    }
  }, [isStreaming, chat.messages]);

  // Track final generated code from completed messages
  useEffect(() => {
    if (!isStreaming) {
      const code = extractLatestCode(chat.messages);
      if (code) {
        setGeneratedCode(code);
      }
    }
  }, [isStreaming, chat.messages]);

  const runtime = useAISDKRuntime(chat, {
    adapters: { attachments: designerAttachmentAdapter },
  });

  // Code shown in right pane: prefer streaming partial, fall back to last complete
  const displayCode = streamingCode ?? generatedCode ?? "";

  return (
    <div className="designer-light-theme flex h-full gap-3 bg-[#f5f5f5] p-3">
      {/* Chat panel */}
      <div className="flex w-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] md:w-[440px] md:min-w-[380px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/50 p-4">
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              title="Back to Adorable"
            >
              <Image
                src="/toddle-logo.svg"
                alt="Toddle"
                width={24}
                height={24}
                className="shrink-0"
              />
            </a>
            <h1 className="text-sm font-semibold text-foreground">
              Toddle Labs - GenUI
            </h1>
          </div>
          {/* Model tier selector */}
          <select
            value={modelTier}
            onChange={(e) =>
              setModelTier(e.target.value as DesignerModelTier)
            }
            className="rounded-md border border-border/50 bg-background px-2 py-1 text-xs text-muted-foreground outline-none transition-colors hover:border-border focus:ring-1 focus:ring-ring/20"
          >
            {Object.entries(MODEL_TIER_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* Chat thread */}
        <div className="flex-1 overflow-hidden">
          <AssistantRuntimeProvider runtime={runtime}>
            <DesignerThread />
          </AssistantRuntimeProvider>
        </div>
      </div>

      {/* Preview panel */}
      <div className="hidden flex-1 overflow-hidden rounded-[24px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] md:flex md:flex-col">
        <PreviewPanel code={displayCode} isStreaming={isStreaming} />
      </div>
    </div>
  );
}
