"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type PreviewPanelProps = {
  code: string;
  isStreaming?: boolean;
};

type Tab = "preview" | "code";

export function PreviewPanel({ code, isStreaming = false }: PreviewPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>("preview");
  const [iframeReady, setIframeReady] = useState(false);
  const latestCodeRef = useRef<string>("");
  const hasCodeRef = useRef(false);

  // Keep latest code in ref so the ready handler can access it
  latestCodeRef.current = code;

  const sendCode = useCallback((codeToSend: string) => {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      { type: "update-code", code: codeToSend },
      "*",
    );
  }, []);

  // Listen for ready messages from the iframe
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== "object") return;

      if (data.type === "ready") {
        setIframeReady(true);
        // Acknowledge so iframe stops retrying
        const iframe = iframeRef.current;
        if (iframe?.contentWindow) {
          iframe.contentWindow.postMessage({ type: "ready-ack" }, "*");
        }
        // Send whatever code we have right now
        if (latestCodeRef.current) {
          sendCode(latestCodeRef.current);
        }
      }
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [sendCode]);

  // When streaming starts and we have code, switch to Code tab
  useEffect(() => {
    if (isStreaming && code) {
      setActiveTab("code");
      hasCodeRef.current = true;
    }
  }, [isStreaming, code]);

  // When streaming finishes after we had code, switch to Preview tab
  useEffect(() => {
    if (!isStreaming && hasCodeRef.current && code) {
      setActiveTab("preview");
    }
    if (!isStreaming) {
      hasCodeRef.current = false;
    }
  }, [isStreaming, code]);

  // Send code updates to the iframe whenever code changes
  useEffect(() => {
    if (!code || !iframeReady) return;
    sendCode(code);
  }, [code, iframeReady, sendCode]);

  const codeVisible = activeTab === "code";

  return (
    <div className="flex h-full flex-col">
      {/* Toggle code/preview */}
      <div className="flex items-center gap-2 border-b border-border/50 bg-background pt-[18px] pr-[18px] pb-[12px] pl-[16px]">
        <button
          type="button"
          onClick={() => setActiveTab("preview")}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            activeTab === "preview"
              ? "bg-accent text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Preview
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("code")}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            activeTab === "code"
              ? "bg-accent text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Code
          {isStreaming && code && (
            <span className="ml-1.5 inline-flex size-1.5 animate-pulse rounded-full bg-primary align-middle" />
          )}
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        {/* Always render iframe, hide with CSS so it stays alive */}
        <iframe
          ref={iframeRef}
          src="/designer/preview"
          className={`absolute inset-0 h-full w-full border-0 bg-white ${
            codeVisible ? "invisible" : "visible"
          }`}
          title="Toddle Designer Preview"
        />
        {codeVisible && (
          <pre className="h-full overflow-auto bg-[#1e1e1e] p-4 text-xs leading-relaxed text-[#d4d4d4]">
            <code>{code || "// Generating code…"}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
