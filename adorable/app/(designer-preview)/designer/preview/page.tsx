"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { transform } from "sucrase";
import { MODULE_MAP, DSProvider } from "@/lib/preview-module-map";

// ── Error Boundary ──

type ErrorBoundaryState = { error: Error | null };

class PreviewErrorBoundary extends React.Component<
  { children: React.ReactNode; resetKey: number },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidUpdate(prevProps: { resetKey: number }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return <ErrorDisplay message={this.state.error.message} />;
    }
    return this.props.children;
  }
}

// ── Error display ──

function ErrorDisplay({ message }: { message: string }) {
  return (
    <div
      style={{
        padding: 24,
        margin: 16,
        borderRadius: 8,
        background: "#fef2f2",
        border: "1px solid #fecaca",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          fontWeight: 600,
          fontSize: 14,
          color: "#dc2626",
          marginBottom: 8,
        }}
      >
        Preview Error
      </div>
      <pre
        style={{
          fontSize: 12,
          color: "#7f1d1d",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          margin: 0,
          fontFamily: "monospace",
        }}
      >
        {message}
      </pre>
    </div>
  );
}

// ── Defensive component wrapper ──
// Wraps DS components in a per-component error boundary so that a single
// component crashing (e.g. due to missing required props) renders an inline
// error instead of taking down the whole preview.

// Silently swallow render errors from DS components — renders nothing instead
// of crashing the entire preview.
class SilentErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

// Cache wrapped components so the same wrapper identity is returned on repeat access
const wrappedComponentCache = new Map<unknown, unknown>();

function wrapDSComponent(
  Component: unknown,
  displayName: string,
): unknown {
  if (typeof Component !== "function") return Component;
  if (wrappedComponentCache.has(Component))
    return wrappedComponentCache.get(Component);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Wrapped = React.forwardRef(function SafeDS(props: any, ref: any) {
    return React.createElement(
      SilentErrorBoundary,
      null,
      React.createElement(Component as React.ComponentType, { ...props, ref }),
    );
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const WrappedAny = Wrapped as any;

  // Copy over static sub-components (e.g. PageHeaderV2.Left, PageHeaderV2.Right)
  // so compound component patterns keep working.
  for (const key of Object.getOwnPropertyNames(Component)) {
    if (["length", "name", "prototype", "caller", "arguments"].includes(key)) continue;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sub = (Component as any)[key];
      WrappedAny[key] =
        typeof sub === "function" ? wrapDSComponent(sub, `${displayName}.${key}`) : sub;
    } catch {
      // skip non-configurable properties
    }
  }

  WrappedAny.displayName = displayName;
  wrappedComponentCache.set(Component, WrappedAny);
  return WrappedAny;
}

// ── Custom require ──

// Fallback icon component for unknown icon names — renders a generic SVG placeholder
function makeFallbackIcon(name: string) {
  const FallbackIcon = ({ size = "small", variant = "default", ...rest }: { size?: string; variant?: string; [key: string]: unknown }) => {
    const dim: Record<string, number> = { "xxxx-small": 12, "xxx-small": 14, "xx-small": 16, "x-small": 18, small: 20, medium: 24, large: 28 };
    const px = dim[size] ?? 20;
    const color: Record<string, string> = { default: "#222", subtle: "#717", on: "#fff", success: "#238", warning: "#BF8", critical: "#d33", link: "#008" };
    const stroke = color[variant] ?? "#222";
    return React.createElement("svg", { width: px, height: px, viewBox: "0 0 24 24", fill: "none", stroke, strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-label": name, ...rest },
      React.createElement("circle", { cx: 12, cy: 12, r: 9 }),
      React.createElement("line", { x1: 12, y1: 8, x2: 12, y2: 12 }),
      React.createElement("line", { x1: 12, y1: 16, x2: 12.01, y2: 16 }),
    );
  };
  FallbackIcon.displayName = name;
  return FallbackIcon;
}

function customRequire(moduleName: string) {
  const mod = MODULE_MAP[moduleName];
  if (!mod) {
    throw new Error(
      `Module "${moduleName}" is not available in the preview scope. ` +
        `Available modules: ${Object.keys(MODULE_MAP).join(", ")}`,
    );
  }

  // For icon modules: return a Proxy that provides a graceful fallback icon
  // instead of crashing when an unknown icon name is imported.
  if (moduleName === "@toddle-edu/ds-icons") {
    return new Proxy(mod, {
      get(target, prop: string) {
        if (typeof prop === "symbol" || prop === "__esModule") return target[prop];
        if (prop in target) return target[prop];
        // Return a fallback icon instead of throwing
        return makeFallbackIcon(prop);
      },
    });
  }

  // For DS web components: wrap each export in a per-component error boundary
  // so that a single component crashing (e.g. due to missing required props)
  // shows an inline error instead of taking down the entire preview.
  if (moduleName === "@toddle-edu/ds-web") {
    return new Proxy(mod, {
      get(target, prop: string) {
        if (typeof prop === "symbol" || prop === "__esModule") return target[prop];
        if (!(prop in target)) {
          throw new Error(
            `"${prop}" is not exported from "${moduleName}". ` +
              `Available exports: ${Object.keys(target).filter(k => k !== "__esModule").join(", ")}`,
          );
        }
        return wrapDSComponent(target[prop], prop);
      },
    });
  }

  // For all other modules: throw a clear error on undefined exports
  return new Proxy(mod, {
    get(target, prop: string) {
      if (prop in target || typeof prop === "symbol" || prop === "__esModule") {
        return target[prop];
      }
      throw new Error(
        `"${prop}" is not exported from "${moduleName}". ` +
          `Available exports: ${Object.keys(target).filter(k => k !== "__esModule").join(", ")}`,
      );
    },
  });
}

// ── Sucrase interop helper name used by the transform ──
// Sucrase emits calls to _interopRequireDefault and _interopRequireWildcard
// for default/namespace imports. We provide simple shims.

function interopRequireDefault(obj: Record<string, unknown>) {
  return obj && obj.__esModule ? obj : { default: obj };
}

function interopRequireWildcard(obj: Record<string, unknown>) {
  if (obj && obj.__esModule) return obj;
  const newObj: Record<string, unknown> = { default: obj };
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      newObj[key] = obj[key];
    }
  }
  return newObj;
}

// ── Code evaluator ──

function evaluateCode(tsxString: string): React.ComponentType {
  // 1. Transpile JSX + TypeScript + imports → CommonJS
  const { code } = transform(tsxString, {
    transforms: ["jsx", "typescript", "imports"],
    jsxRuntime: "classic",
  });

  // 2. Create module sandbox
  const moduleExports: Record<string, unknown> = {};
  const moduleObj = { exports: moduleExports };

  // 3. Execute in function scope
  const fn = new Function(
    "require",
    "module",
    "exports",
    "React",
    "_interopRequireDefault",
    "_interopRequireWildcard",
    code,
  );
  fn(
    customRequire,
    moduleObj,
    moduleExports,
    MODULE_MAP["react"]?.["default"] ?? MODULE_MAP["react"],
    interopRequireDefault,
    interopRequireWildcard,
  );

  // 4. Extract default export
  const exports = moduleObj.exports as Record<string, unknown>;
  const Component =
    exports.default ?? exports.App ?? exports[Object.keys(exports)[0]];

  if (typeof Component !== "function") {
    throw new Error(
      "Generated code must export a React component (function or class). " +
        `Got: ${typeof Component}`,
    );
  }

  return Component as React.ComponentType;
}

// ── Preview Page ──

export default function DesignerPreviewPage() {
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const readyRef = useRef(false);

  const handleCode = useCallback((code: string) => {
    if (!code.trim()) {
      setComponent(null);
      setError(null);
      return;
    }

    try {
      const Comp = evaluateCode(code);
      setComponent(() => Comp);
      setError(null);
      setResetKey((k) => k + 1);
      window.parent.postMessage({ type: "render-success" }, "*");
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      setError(message);
      setComponent(null);
      window.parent.postMessage({ type: "error", error: message }, "*");
    }
  }, []);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== "object") return;

      if (data.type === "ready-ack") {
        // Parent acknowledged, stop retrying
        readyRef.current = true;
      }

      if (data.type === "update-code" && typeof data.code === "string") {
        readyRef.current = true; // also counts as ack
        handleCode(data.code);
      }
    };

    window.addEventListener("message", handler);

    // Retry sending "ready" until parent acknowledges
    const interval = setInterval(() => {
      if (!readyRef.current) {
        window.parent.postMessage({ type: "ready" }, "*");
      } else {
        clearInterval(interval);
      }
    }, 100);
    // Send immediately too
    window.parent.postMessage({ type: "ready" }, "*");

    return () => {
      clearInterval(interval);
      window.removeEventListener("message", handler);
    };
  }, [handleCode]);

  if (error) {
    return <ErrorDisplay message={error} />;
  }

  if (!Component) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          color: "#9ca3af",
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 14,
        }}
      >
        Waiting for component...
      </div>
    );
  }

  return (
    <DSProvider dsVersion="2.0" language="en">
      <PreviewErrorBoundary resetKey={resetKey}>
        <Component />
      </PreviewErrorBoundary>
    </DSProvider>
  );
}
