"use client";

import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { MarkdownTextPrimitive } from "@assistant-ui/react-markdown";
import remarkGfm from "remark-gfm";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import {
  ComposerAddAttachment,
  ComposerAttachments,
  UserMessageAttachments,
} from "@/components/assistant-ui/attachment";
import { Button } from "@/components/ui/button";
import {
  ActionBarPrimitive,
  AssistantIf,
  ComposerPrimitive,
  ErrorPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  useAssistantState,
} from "@assistant-ui/react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  RefreshCwIcon,
  SquareIcon,
} from "lucide-react";
import Image from "next/image";
import { type FC, useMemo } from "react";
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from "@/components/ai-elements/chain-of-thought";
import { Reasoning, ReasoningGroup } from "@/components/assistant-ui/reasoning";

export const DesignerThread: FC = () => {
  return (
    <ThreadPrimitive.Root
      className="aui-root aui-thread-root @container flex h-full flex-col bg-background"
      style={{
        ["--thread-max-width" as string]: "44rem",
      }}
    >
      <ThreadPrimitive.Viewport className="aui-thread-viewport relative flex flex-1 flex-col overflow-x-hidden overflow-y-scroll px-4 pt-4">
        <AssistantIf condition={({ thread }) => thread.isEmpty}>
          <DesignerWelcome />
        </AssistantIf>

        <ThreadPrimitive.Messages
          components={{
            UserMessage: DesignerUserMessage,
            AssistantMessage: DesignerAssistantMessage,
          }}
        />

        <ThreadPrimitive.ViewportFooter className="aui-thread-viewport-footer sticky bottom-0 mx-auto mt-auto flex w-full max-w-(--thread-max-width) flex-col gap-4 overflow-visible rounded-t-3xl bg-background pb-4">
          <ThreadScrollToBottom />
          <DesignerComposer />
        </ThreadPrimitive.ViewportFooter>
      </ThreadPrimitive.Viewport>
    </ThreadPrimitive.Root>
  );
};

const DesignerWelcome: FC = () => {
  return (
    <div className="mx-auto my-auto flex w-full max-w-(--thread-max-width) grow flex-col items-center justify-center">
      <div className="flex flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center">
          <Image
            src="/ai.svg"
            alt="AI"
            width={48}
            height={48}
            className="size-12 object-contain"
          />
        </div>
        <h1
          className="animate-in text-xl font-semibold tracking-tight duration-300 fade-in slide-in-from-bottom-2"
          style={{ color: "var(--card-foreground)" }}
        >
          Toddle Labs - GenUI
        </h1>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Describe the UI you want to build and I&apos;ll generate it using the
          Toddle Design System. All components follow your DS guidelines.
        </p>
      </div>

      <div className="mt-8 grid w-full max-w-sm grid-cols-1 gap-2 px-4">
        {DESIGNER_SUGGESTIONS.map((suggestion) => (
          <ComposerPrimitive.Root key={suggestion.prompt} asChild>
            <div>
              <ComposerPrimitive.AddAttachment />
              <ComposerPrimitive.Input
                value={suggestion.prompt}
                className="hidden"
              />
              <ComposerPrimitive.Send asChild>
                <button
                  type="submit"
                  className="w-full rounded-lg border border-border/50 bg-card p-3 text-left text-sm transition-colors hover:border-border hover:bg-accent"
                >
                  <span className="font-medium text-foreground">
                    {suggestion.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {suggestion.label}
                  </span>
                </button>
              </ComposerPrimitive.Send>
            </div>
          </ComposerPrimitive.Root>
        ))}
      </div>
    </div>
  );
};

const DESIGNER_SUGGESTIONS = [
  {
    title: "Login form",
    label: "Email, password, forgot password link",
    prompt:
      "Build a login form with email and password inputs, a submit button, and a forgot password link using Toddle DS",
  },
  {
    title: "Settings page",
    label: "Profile settings with tabs and toggles",
    prompt:
      "Build a settings page with tabs for Profile, Notifications, and Privacy. Include text inputs, toggles, and save button using Toddle DS",
  },
  {
    title: "Data table",
    label: "Sortable table with filters and bulk actions",
    prompt:
      "Build a data table showing student names, status tags, and grades with a search bar and filter menu using Toddle DS",
  },
  {
    title: "Dashboard cards",
    label: "Stats overview with progress indicators",
    prompt:
      "Build a dashboard with 4 stat cards showing metrics, progress bars, and trend tags using Toddle DS",
  },
];

const DesignerComposer: FC = () => {
  return (
    <ComposerPrimitive.Root className="aui-composer-root relative flex w-full flex-col">
      <ComposerPrimitive.AttachmentDropzone className="flex w-full flex-col rounded-2xl border border-input bg-background px-1 pt-2 transition-shadow outline-none has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-2 has-[textarea:focus-visible]:ring-ring/20 data-[dragging=true]:border-dashed data-[dragging=true]:border-ring data-[dragging=true]:bg-accent/50">
        <ComposerAttachments />
        <ComposerPrimitive.Input
          placeholder="Describe the UI you want to build..."
          className="aui-composer-input mb-1 max-h-32 min-h-12 w-full resize-none bg-transparent px-4 pt-2 pb-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0"
          rows={1}
          aria-label="Design prompt"
        />
        <div className="relative mx-2 mb-2 flex items-center justify-between">
          <ComposerAddAttachment />

          <AssistantIf condition={({ thread }) => !thread.isRunning}>
            <ComposerPrimitive.Send asChild>
              <TooltipIconButton
                tooltip="Send"
                side="bottom"
                type="submit"
                variant="default"
                size="icon"
                className="size-8 rounded-full"
                aria-label="Send"
              >
                <ArrowUpIcon className="size-4" />
              </TooltipIconButton>
            </ComposerPrimitive.Send>
          </AssistantIf>

          <AssistantIf condition={({ thread }) => thread.isRunning}>
            <ComposerPrimitive.Cancel asChild>
              <Button
                type="button"
                variant="default"
                size="icon"
                className="size-8 rounded-full"
                aria-label="Stop generating"
              >
                <SquareIcon className="size-3 fill-current" />
              </Button>
            </ComposerPrimitive.Cancel>
          </AssistantIf>
        </div>
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
};

const ThreadScrollToBottom: FC = () => {
  return (
    <ThreadPrimitive.ScrollToBottom asChild>
      <TooltipIconButton
        tooltip="Scroll to bottom"
        variant="outline"
        className="absolute -top-12 z-10 self-center rounded-full p-4 disabled:invisible dark:bg-background dark:hover:bg-accent"
      >
        <ArrowDownIcon />
      </TooltipIconButton>
    </ThreadPrimitive.ScrollToBottom>
  );
};

/**
 * Strip code fences from assistant text so they don't appear in the chat.
 * The generated code is shown in the right-pane Code/Preview panel instead.
 */
function stripCodeBlocks(text: string): string {
  // Remove complete fenced code blocks
  let stripped = text.replace(
    /```(?:tsx|jsx|ts|js|typescript|javascript)?\s*\n[\s\S]*?```/g,
    "",
  );
  // Remove partial (unclosed) code fence at the end
  stripped = stripped.replace(
    /```(?:tsx|jsx|ts|js|typescript|javascript)?\s*\n[\s\S]*$/,
    "",
  );
  return stripped.trim();
}

const DesignerAssistantTextPart: FC<{ text: string }> = ({ text }) => {
  // Detect if we've started outputting a code block
  const hasCodeBlock = /```(?:tsx|jsx|ts|js|typescript|javascript)?/.test(text);
  const isComplete = /```[\s\S]*?```/.test(text);

  const preprocess = useMemo(
    () => (raw: string) => stripCodeBlocks(raw),
    [],
  );

  return (
    <div>
      <MarkdownTextPrimitive
        remarkPlugins={[remarkGfm]}
        className="aui-md"
        preprocess={preprocess}
      />
      {hasCodeBlock && (
        <ChainOfThought defaultOpen={!isComplete} className="mt-3">
          <ChainOfThoughtHeader active={!isComplete}>
            {isComplete ? "Code generated" : "Generating code…"}
          </ChainOfThoughtHeader>
          <ChainOfThoughtContent>
            <ChainOfThoughtStep
              label={isComplete ? "Component ready in the Code tab →" : "Writing component…"}
              icon={CodeIcon}
              status={isComplete ? "done" : "running"}
            />
          </ChainOfThoughtContent>
        </ChainOfThought>
      )}
    </div>
  );
};

const DesignerAssistantMessage: FC = () => {
  const isRunning = useAssistantState(({ thread }) => thread.isRunning);

  return (
    <MessagePrimitive.Root
      className="relative mx-auto w-full max-w-(--thread-max-width) animate-in py-3 duration-150 fade-in slide-in-from-bottom-1"
      data-role="assistant"
    >
      <div className="px-2 leading-relaxed wrap-break-word text-foreground">
        <MessagePrimitive.Parts
          components={{
            Text: (props) => <DesignerAssistantTextPart text={props.text} />,
            Reasoning: Reasoning,
            ReasoningGroup: ({ children, startIndex, endIndex }) => (
              <ReasoningGroup startIndex={startIndex} endIndex={endIndex}>
                {children}
              </ReasoningGroup>
            ),
          }}
        />
        <MessagePrimitive.Error>
          <ErrorPrimitive.Root className="mt-2 rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
            <ErrorPrimitive.Message className="line-clamp-2" />
          </ErrorPrimitive.Root>
        </MessagePrimitive.Error>
      </div>

      <div className="mt-1 ml-2 flex">
        <ActionBarPrimitive.Root
          hideWhenRunning
          autohide="not-last"
          className="-ml-1 flex gap-1 text-muted-foreground"
        >
          <ActionBarPrimitive.Copy asChild>
            <TooltipIconButton tooltip="Copy">
              <AssistantIf condition={({ message }) => message.isCopied}>
                <CheckIcon />
              </AssistantIf>
              <AssistantIf condition={({ message }) => !message.isCopied}>
                <CopyIcon />
              </AssistantIf>
            </TooltipIconButton>
          </ActionBarPrimitive.Copy>
          <ActionBarPrimitive.Reload asChild>
            <TooltipIconButton tooltip="Regenerate">
              <RefreshCwIcon />
            </TooltipIconButton>
          </ActionBarPrimitive.Reload>
        </ActionBarPrimitive.Root>
      </div>
    </MessagePrimitive.Root>
  );
};

const DesignerUserMessage: FC = () => {
  return (
    <MessagePrimitive.Root
      className="mx-auto grid w-full max-w-(--thread-max-width) animate-in auto-rows-auto grid-cols-[minmax(72px,1fr)_auto] content-start gap-y-2 px-2 py-3 duration-150 fade-in slide-in-from-bottom-1 [&:where(>*)]:col-start-2"
      data-role="user"
    >
      <UserMessageAttachments />
      <div className="relative col-start-2 min-w-0">
        <div className="rounded-2xl bg-muted px-4 py-2.5 wrap-break-word text-foreground">
          <MessagePrimitive.Parts />
        </div>
      </div>
    </MessagePrimitive.Root>
  );
};
