"use client";

import {
  SandpackProvider,
  SandpackPreview as SandpackPreviewPane,
  SandpackCodeEditor,
} from "@codesandbox/sandpack-react";
import { useState } from "react";

type SandpackDesignerPreviewProps = {
  code: string;
  showCode?: boolean;
};

/**
 * Sandpack-based live preview for Toddle DS components.
 *
 * Because the @toddle-edu packages are private and not available on npm
 * for Sandpack's in-browser bundler, we provide stub modules that
 * re-export mock implementations. The designer sees a live preview
 * with the correct component structure and layout, using lightweight
 * stand-ins for the actual DS components.
 *
 * When the real @toddle-edu packages are published to a registry
 * accessible by Sandpack, swap the stubs for the real dependencies.
 */

const DS_WEB_STUB = `
// Stub implementations of @toddle-edu/ds-web components for preview
import React from "react";

// ── Button helpers ──
// Real ButtonV2 API: variant = "primary" | "neutral" | "progressive" | "destructive" | "toddle-buddy"
//                   type    = "fill" | "outlined" | "plain" | "inline"
const BUTTON_STYLES = {
  primary: {
    fill:     { background: "#d33852", color: "#fff", border: "none" },
    outlined: { background: "transparent", color: "#d33852", border: "1px solid #d33852" },
    plain:    { background: "transparent", color: "#d33852", border: "none" },
    inline:   { background: "transparent", color: "#d33852", border: "none", textDecoration: "underline", padding: 0 },
  },
  neutral: {
    fill:     { background: "#222222", color: "#fff", border: "none" },
    outlined: { background: "transparent", color: "#222222", border: "1px solid #dbdbdb" },
    plain:    { background: "transparent", color: "#222222", border: "none" },
    inline:   { background: "transparent", color: "#717171", border: "none", textDecoration: "underline", padding: 0 },
  },
  progressive: {
    fill:     { background: "#008392", color: "#fff", border: "none" },
    outlined: { background: "transparent", color: "#008392", border: "1px solid #008392" },
    plain:    { background: "transparent", color: "#008392", border: "none" },
    inline:   { background: "transparent", color: "#008392", border: "none", textDecoration: "underline", padding: 0 },
  },
  destructive: {
    fill:     { background: "#d33852", color: "#fff", border: "none" },
    outlined: { background: "transparent", color: "#d33852", border: "1px solid #d33852" },
    plain:    { background: "transparent", color: "#d33852", border: "none" },
    inline:   { background: "transparent", color: "#d33852", border: "none", textDecoration: "underline", padding: 0 },
  },
  "toddle-buddy": {
    fill:     { background: "#9f49cc", color: "#fff", border: "none" },
    outlined: { background: "transparent", color: "#9f49cc", border: "1px solid #9f49cc" },
    plain:    { background: "transparent", color: "#9f49cc", border: "none" },
    inline:   { background: "transparent", color: "#9f49cc", border: "none", textDecoration: "underline", padding: 0 },
  },
};

const BUTTON_SIZE_PADDING = { "x-small": "4px 8px", small: "6px 12px", medium: "8px 16px", large: "10px 20px" };
const BUTTON_FONT_SIZE = { "x-small": 12, small: 13, medium: 14, large: 15 };

export const ButtonV2 = ({ children, variant = "primary", type = "fill", size = "medium", icon, rightIcon, isFullWidth, disabled, onClick, isActivated, ...rest }) => {
  const styles = (BUTTON_STYLES[variant] || BUTTON_STYLES.primary)[type] || BUTTON_STYLES.primary.fill;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: type === "inline" ? 0 : (BUTTON_SIZE_PADDING[size] || "8px 16px"),
        borderRadius: type === "inline" ? 0 : 8,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: BUTTON_FONT_SIZE[size] || 14,
        fontWeight: 600,
        width: isFullWidth ? "100%" : undefined,
        justifyContent: isFullWidth ? "center" : undefined,
        transition: "opacity 0.15s",
        ...styles,
      }}
      {...rest}
    >
      {icon}{children}{rightIcon}
    </button>
  );
};

export const IconButtonV2 = ({ icon, variant = "neutral", type = "outlined", size = "medium", disabled, onClick, isActivated, badgeProps, ...rest }) => {
  const dim = { "x-small": 24, small: 28, medium: 32, large: 36 }[size] || 32;
  const styles = (BUTTON_STYLES[variant] || BUTTON_STYLES.neutral)[type] || BUTTON_STYLES.neutral.outlined;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: dim, height: dim,
        borderRadius: 8,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: disabled ? 0.5 : 1,
        ...styles,
      }}
      {...rest}
    >
      {icon}
    </button>
  );
};

export const ButtonDisclosureV2 = ({ children, ...props }) => (
  <ButtonV2 rightIcon={<span style={{ fontSize: 10, marginLeft: 2 }}>▾</span>} {...props}>{children}</ButtonV2>
);
export const IconDisclosureV2 = ({ icon, ...props }) => (
  <IconButtonV2 icon={<span style={{ display: "flex", alignItems: "center", gap: 2 }}>{icon}<span style={{ fontSize: 8 }}>▾</span></span>} {...props} />
);

// Form
export const TextInputV2 = ({ label, error, subText, leadingIcon, trailingIcon, size = "medium", variant = "outlined", ...rest }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    {label && <label style={{ fontSize: 13, fontWeight: 500, color: "#374151" }}>{label}</label>}
    <div style={{ display: "flex", alignItems: "center", border: variant === "outlined" ? "1px solid " + (error ? "#ef4444" : "#d1d5db") : "none", borderRadius: 8, padding: "0 8px", background: "#fff" }}>
      {leadingIcon && <span style={{ marginRight: 6, color: "#9ca3af" }}>{leadingIcon}</span>}
      <input style={{ flex: 1, border: "none", outline: "none", padding: size === "small" ? "6px 0" : "10px 0", fontSize: 14 }} {...rest} />
      {trailingIcon && <span style={{ marginLeft: 6, color: "#9ca3af" }}>{trailingIcon}</span>}
    </div>
    {error && <span style={{ fontSize: 12, color: "#ef4444" }}>{error}</span>}
    {subText && !error && <span style={{ fontSize: 12, color: "#6b7280" }}>{subText}</span>}
  </div>
);

export const TextAreaInputV2 = ({ label, error, subText, ...rest }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    {label && <label style={{ fontSize: 13, fontWeight: 500, color: "#374151" }}>{label}</label>}
    <textarea style={{ border: "1px solid " + (error ? "#ef4444" : "#d1d5db"), borderRadius: 8, padding: 10, fontSize: 14, resize: "vertical", minHeight: 80 }} {...rest} />
    {error && <span style={{ fontSize: 12, color: "#ef4444" }}>{error}</span>}
    {subText && !error && <span style={{ fontSize: 12, color: "#6b7280" }}>{subText}</span>}
  </div>
);

export const SearchInput = ({ size = "medium", placeholder, value, onChange, ...rest }) => (
  <div style={{ display: "flex", alignItems: "center", border: "1px solid #d1d5db", borderRadius: 8, padding: "0 8px", background: "#fff" }}>
    <span style={{ marginRight: 6, color: "#9ca3af" }}>🔍</span>
    <input
      style={{ flex: 1, border: "none", outline: "none", padding: "8px 0", fontSize: 14 }}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      {...rest}
    />
  </div>
);

export const CheckboxV2 = ({ isChecked, onChange, disabled, children, size = "medium", ...rest }) => (
  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, fontSize: 14 }}>
    <input type="checkbox" checked={isChecked} onChange={onChange} disabled={disabled} style={{ width: size === "small" ? 14 : 18, height: size === "small" ? 14 : 18 }} />
    {children}
  </label>
);

export const RadioButtonV2 = ({ isChecked, onChange, disabled, children, name, value }) => (
  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, fontSize: 14 }}>
    <input type="radio" checked={isChecked} onChange={onChange} disabled={disabled} name={name} value={value} />
    {children}
  </label>
);

export const ToggleSwitchV2 = ({ checked, onChange, disabled, size = "medium" }) => (
  <button
    role="switch"
    aria-checked={checked}
    onClick={() => !disabled && onChange?.({ target: { checked: !checked } })}
    style={{
      width: size === "large" ? 48 : 36,
      height: size === "large" ? 28 : 20,
      borderRadius: 999,
      border: "none",
      background: checked ? "#6366f1" : "#d1d5db",
      position: "relative",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "background 0.2s",
    }}
  >
    <span style={{
      position: "absolute",
      top: 2,
      left: checked ? (size === "large" ? 22 : 18) : 2,
      width: size === "large" ? 24 : 16,
      height: size === "large" ? 24 : 16,
      borderRadius: "50%",
      background: "#fff",
      transition: "left 0.2s",
    }} />
  </button>
);

export const SelectDropdownV2 = ({ options = [], value, onChange, placeholder, label }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    {label && <label style={{ fontSize: 13, fontWeight: 500, color: "#374151" }}>{label}</label>}
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      style={{ border: "1px solid #d1d5db", borderRadius: 8, padding: "8px 12px", fontSize: 14, background: "#fff" }}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
    </select>
  </div>
);

export const DatePickerV2 = ({ value, onChange, placeholder }) => (
  <input type="date" value={value} onChange={(e) => onChange?.(e.target.value)} placeholder={placeholder} style={{ border: "1px solid #d1d5db", borderRadius: 8, padding: "8px 12px", fontSize: 14 }} />
);

export const TimePickerV2 = ({ value, onChange }) => (
  <input type="time" value={value} onChange={(e) => onChange?.(e.target.value)} style={{ border: "1px solid #d1d5db", borderRadius: 8, padding: "8px 12px", fontSize: 14 }} />
);

export const ColorPickerV2 = ({ value, onChange }) => (
  <input type="color" value={value} onChange={(e) => onChange?.(e.target.value)} style={{ width: 40, height: 40, border: "none", cursor: "pointer" }} />
);

export const UploadV2 = ({ children, onFileSelect }) => (
  <div style={{ border: "2px dashed #d1d5db", borderRadius: 8, padding: 24, textAlign: "center", color: "#6b7280", cursor: "pointer" }}>
    {children || "Drop files here or click to upload"}
  </div>
);

export const FormInputError = ({ error }) => error ? <span style={{ fontSize: 12, color: "#ef4444" }}>{error}</span> : null;

export const ChecklistDropdownV2 = SelectDropdownV2;

export const Label = ({ label, subText, suffix, prefix, titleSuffix, size = "medium", htmlFor }) => (
  <label htmlFor={htmlFor} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {prefix}
      <span style={{ fontSize: size === "large" ? 16 : size === "small" ? 12 : 14, fontWeight: 500, color: "#111" }}>{label}</span>
      {titleSuffix}
    </div>
    {subText && <span style={{ fontSize: 12, color: "#6b7280" }}>{subText}</span>}
    {suffix}
  </label>
);

// Display
const alertColors = { info: "#3b82f6", error: "#ef4444", warning: "#f59e0b", success: "#22c55e" };
export const AlertV2 = ({ type = "info", title, message, isClosable, onClose, variant = "inline" }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: 12, borderRadius: 8, background: alertColors[type] + "15", border: "1px solid " + alertColors[type] + "40" }}>
    <div style={{ flex: 1 }}>
      {title && <div style={{ fontWeight: 600, fontSize: 14, color: alertColors[type], marginBottom: 2 }}>{title}</div>}
      {message && <div style={{ fontSize: 13, color: "#374151" }}>{message}</div>}
    </div>
    {isClosable && <button onClick={onClose} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 16 }}>✕</button>}
  </div>
);

export const BadgeV2 = ({ value, variant = "filled", size = "small" }) => (
  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 20, height: 20, borderRadius: 10, background: "#6366f1", color: "#fff", fontSize: 11, fontWeight: 600, padding: "0 6px" }}>{value}</span>
);

const avatarColors = { blue: "#3b82f6", violet: "#8b5cf6", teal: "#14b8a6", pink: "#ec4899", yellow: "#eab308", purple: "#a855f7", green: "#22c55e", orange: "#f97316", red: "#ef4444", neutral: "#6b7280" };
const avatarSizes = { "xxx-small": 20, "xx-small": 24, "x-small": 28, small: 32, medium: 40, large: 48, "x-large": 64 };
export const AvatarV2 = ({ name = "", size = "medium", shape = "circle", color = "blue", src }) => {
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const dim = avatarSizes[size] || 40;
  return (
    <div style={{
      width: dim, height: dim, borderRadius: shape === "circle" ? "50%" : 8,
      background: src ? undefined : avatarColors[color] || "#6b7280",
      color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: dim * 0.4, fontWeight: 600, overflow: "hidden",
    }}>
      {src ? <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials}
    </div>
  );
};

const tagColors = { neutral: "#6b7280", teal: "#14b8a6", blue: "#3b82f6", violet: "#8b5cf6", yellow: "#eab308", pink: "#ec4899", orange: "#f97316", red: "#ef4444", green: "#22c55e", purple: "#a855f7" };
export const TagV2 = ({ children, color = "neutral", type = "filled", size = "medium", prefix, onClose, onClick, isDisabled }) => (
  <span onClick={onClick} style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: size === "small" ? "2px 8px" : "4px 10px",
    borderRadius: 6,
    background: type === "filled" ? tagColors[color] + "20" : "transparent",
    border: type === "outlined" ? "1px solid " + tagColors[color] : "none",
    color: tagColors[color], fontSize: size === "small" ? 12 : 13, fontWeight: 500,
    cursor: onClick ? "pointer" : "default", opacity: isDisabled ? 0.5 : 1,
  }}>
    {prefix}{children}
    {onClose && <button onClick={(e) => { e.stopPropagation(); onClose(e); }} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 12, color: "inherit", padding: 0 }}>✕</button>}
  </span>
);

export const Chip = ({ children, icon, disabled, isClosable, size = "small", onClose }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: size === "xx-small" ? "1px 6px" : "3px 10px",
    borderRadius: 999, background: "#f3f4f6", color: "#374151",
    fontSize: size === "xx-small" ? 11 : 13, opacity: disabled ? 0.5 : 1,
  }}>
    {icon}{children}
    {isClosable && <button onClick={onClose} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 10, color: "#6b7280", padding: 0 }}>✕</button>}
  </span>
);

export const TooltipV2 = ({ children, tooltip }) => <span title={typeof tooltip === "string" ? tooltip : ""}>{children}</span>;

export const EmptyStateV2 = ({ title, message, illustration, actionElement }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 48, textAlign: "center", color: "#6b7280" }}>
    {illustration}
    {title && <h3 style={{ fontSize: 18, fontWeight: 600, color: "#111", marginTop: 16 }}>{title}</h3>}
    {message && <p style={{ fontSize: 14, marginTop: 8 }}>{message}</p>}
    {actionElement && <div style={{ marginTop: 16 }}>{actionElement}</div>}
  </div>
);

export const SkeletonLoader = ({ width = 200, height = 20, borderRadius = 4 }) => (
  <div style={{ width, height, borderRadius, background: "linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
);

export const ToddleLoader = ({ size = "medium" }) => (
  <div style={{ width: size === "small" ? 24 : 40, height: size === "small" ? 24 : 40, border: "3px solid #e5e7eb", borderTopColor: "#6366f1", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
);

export const ProgressIndicator = ({ variant = "progress-bar", progress = 0, size }) => {
  if (variant === "progress-circle") {
    const dim = typeof size === "number" ? size : 48;
    return (
      <div style={{ width: dim, height: dim, borderRadius: "50%", background: \`conic-gradient(#6366f1 \${progress * 3.6}deg, #e5e7eb 0deg)\`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 11, fontWeight: 600 }}>{progress}%</span>
      </div>
    );
  }
  return (
    <div style={{ height: 6, background: "#e5e7eb", borderRadius: 3, overflow: "hidden" }}>
      <div style={{ height: "100%", width: progress + "%", background: "#6366f1", borderRadius: 3, transition: "width 0.3s" }} />
    </div>
  );
};

export const MatchingText = ({ text = "", matchText = "" }) => {
  if (!matchText) return <span>{text}</span>;
  const idx = text.toLowerCase().indexOf(matchText.toLowerCase());
  if (idx === -1) return <span>{text}</span>;
  return <span>{text.slice(0, idx)}<mark style={{ background: "#fef08a" }}>{text.slice(idx, idx + matchText.length)}</mark>{text.slice(idx + matchText.length)}</span>;
};

export const Acronym = ({ text = "", size = "medium", color = "blue" }) => {
  const acronym = text.split(" ").map((w) => w[0]).join("").toUpperCase();
  return <span style={{ fontSize: size === "small" ? 12 : 16, fontWeight: 600, color: avatarColors[color] || "#6366f1" }}>{acronym}</span>;
};

// Navigation
export const TabsV2 = ({ options = [], value, onChange, variant = "inline" }) => (
  <div style={{ display: "flex", gap: 0, borderBottom: variant === "inline" ? "1px solid #e5e7eb" : "none" }}>
    {options.map((opt) => (
      <button key={opt.value} onClick={() => onChange?.(opt.value)} disabled={opt.disabled}
        style={{
          padding: "8px 16px", border: "none", borderBottom: value === opt.value ? "2px solid #6366f1" : "2px solid transparent",
          background: variant === "container" && value === opt.value ? "#f3f4f6" : "transparent",
          color: value === opt.value ? "#6366f1" : "#6b7280", fontWeight: value === opt.value ? 600 : 400,
          fontSize: 14, cursor: opt.disabled ? "not-allowed" : "pointer",
        }}
      >
        {opt.prefix}{opt.label || opt.value}{opt.suffix}
      </button>
    ))}
  </div>
);

export const SideNavigationV2 = ({ items = [], activeItem, onItemClick }) => (
  <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
    {items.map((item) => (
      <button key={item.key} onClick={() => onItemClick?.(item.key)}
        style={{
          display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 6,
          border: "none", background: activeItem === item.key ? "#ede9fe" : "transparent",
          color: activeItem === item.key ? "#6366f1" : "#374151",
          cursor: "pointer", fontSize: 14, textAlign: "left",
        }}
      >
        {item.icon}<span>{item.label}</span>
      </button>
    ))}
  </nav>
);

export const SegmentControlV2 = ({ options = [], value, onChange }) => (
  <div style={{ display: "inline-flex", background: "#f3f4f6", borderRadius: 8, padding: 2 }}>
    {options.map((opt) => (
      <button key={opt.value} onClick={() => onChange?.(opt.value)}
        style={{
          padding: "6px 14px", borderRadius: 6, border: "none",
          background: value === opt.value ? "#fff" : "transparent",
          boxShadow: value === opt.value ? "0 1px 2px rgba(0,0,0,0.1)" : "none",
          color: value === opt.value ? "#111" : "#6b7280",
          fontSize: 13, fontWeight: 500, cursor: "pointer",
        }}
      >
        {opt.label || opt.value}
      </button>
    ))}
  </div>
);

export const PageHeaderV2 = ({ title, subtitle, actions }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0", borderBottom: "1px solid #e5e7eb" }}>
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: "#111", margin: 0 }}>{title}</h1>
      {subtitle && <p style={{ fontSize: 14, color: "#6b7280", margin: "4px 0 0" }}>{subtitle}</p>}
    </div>
    {actions && <div style={{ display: "flex", gap: 8 }}>{actions}</div>}
  </div>
);

// Data
export const TableV2 = ({ columns = [], data = [] }) => (
  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
    <thead>
      <tr>{columns.map((col) => <th key={col.key} style={{ textAlign: "left", padding: "10px 12px", borderBottom: "2px solid #e5e7eb", color: "#6b7280", fontWeight: 500, fontSize: 13 }}>{col.title}</th>)}</tr>
    </thead>
    <tbody>
      {data.map((row, i) => (
        <tr key={i} style={{ borderBottom: "1px solid #f3f4f6" }}>
          {columns.map((col) => <td key={col.key} style={{ padding: "10px 12px" }}>{row[col.key]}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);

export const List = ({ data = [], showSelection, selectionType, rowsSelected = [], onRowSelection, onClick }) => (
  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
    {data.map((item) => (
      <li key={item.id} onClick={(e) => onClick?.(item.id, e)}
        style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderBottom: "1px solid #f3f4f6", cursor: onClick ? "pointer" : "default" }}>
        {showSelection && selectionType === "checkbox" && <input type="checkbox" checked={rowsSelected.includes(item.id)} onChange={() => {}} />}
        {item.prefix}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, color: "#111" }}>{item.value}</div>
          {item.subText && <div style={{ fontSize: 12, color: "#6b7280" }}>{item.subText}</div>}
        </div>
        {item.suffix}
      </li>
    ))}
  </ul>
);

export const TextList = ({ data = [], type = "unordered", label }) => {
  const Tag = type === "ordered" ? "ol" : "ul";
  return (
    <div>
      {label && <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 4 }}>{label}</div>}
      <Tag style={{ paddingLeft: 20, margin: 0 }}>
        {data.map((item) => <li key={item.key} style={{ fontSize: 14, marginBottom: 2 }}>{item.value}</li>)}
      </Tag>
    </div>
  );
};

export const FilterMenu = ({ children }) => children;

// Media
export const MediaCardV2 = ({ src, title, subtitle }) => (
  <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
    {src && <img src={src} alt={title} style={{ width: "100%", height: 160, objectFit: "cover" }} />}
    <div style={{ padding: 12 }}>
      {title && <div style={{ fontWeight: 500, fontSize: 14 }}>{title}</div>}
      {subtitle && <div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>{subtitle}</div>}
    </div>
  </div>
);

export const CardSelectionV2 = ({ children, isSelected, onClick }) => (
  <div onClick={onClick} style={{
    border: "2px solid " + (isSelected ? "#6366f1" : "#e5e7eb"), borderRadius: 8, padding: 16,
    cursor: "pointer", background: isSelected ? "#ede9fe" : "#fff",
  }}>{children}</div>
);

// Actions
export const BulkActionToolbar = ({ selectedCount, actions = [], onClear }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 16px", background: "#ede9fe", borderRadius: 8, fontSize: 14 }}>
    <span style={{ fontWeight: 500 }}>{selectedCount} selected</span>
    {actions.map((a, i) => <button key={i} onClick={a.onClick} style={{ border: "none", background: "none", color: "#6366f1", cursor: "pointer", fontWeight: 500 }}>{a.label}</button>)}
    {onClear && <button onClick={onClear} style={{ border: "none", background: "none", color: "#6b7280", cursor: "pointer", marginLeft: "auto" }}>Clear</button>}
  </div>
);

export const Dropdown = ({ children }) => children;
export const Menu = ({ options = [] }) => (
  <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 4, minWidth: 160 }}>
    {options.map((opt) => <div key={opt.key} style={{ padding: "6px 10px", fontSize: 14, cursor: "pointer", borderRadius: 4 }}>{opt.label}</div>)}
  </div>
);

// Layout
export const Divider = () => <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "12px 0" }} />;

export const DialogV2 = ({ isOpen, onClose, variant, title, subtitle, message, buttonOneText, buttonTwoText, onButtonOneClick, onButtonTwoClick }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#fff", borderRadius: 12, padding: 24, minWidth: 360, maxWidth: 480 }}>
        {title && <h2 style={{ fontSize: 18, fontWeight: 600, color: variant === "delete-dialog" ? "#ef4444" : "#111", margin: 0 }}>{title}</h2>}
        {subtitle && <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>{subtitle}</p>}
        {message && <p style={{ fontSize: 14, color: "#374151", marginTop: 12 }}>{message}</p>}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 20 }}>
          {buttonOneText && <ButtonV2 variant="neutral" type="outlined" onClick={onButtonOneClick}>{buttonOneText}</ButtonV2>}
          {buttonTwoText && <ButtonV2 variant={variant === "delete-dialog" ? "destructive" : "primary"} type="fill" onClick={onButtonTwoClick}>{buttonTwoText}</ButtonV2>}
        </div>
      </div>
    </div>
  );
};

export const ModalV2 = ({ children, isOpen, onClose, shouldCloseOnOverlayClick, shouldCloseOnEsc }) => {
  if (!isOpen) return null;
  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={shouldCloseOnOverlayClick ? onClose : undefined}
    >
      <div
        style={{ background: "#fff", borderRadius: 12, width: "90%", maxWidth: 600, maxHeight: "85vh", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 16px 48px rgba(0,0,0,0.18)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

export const ModalHeaderV2 = ({ title, caption, subtitle, isClosable, hasSeparator = true, actionElement, prefix, children, onClose, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: hasSeparator ? "1px solid #ebebeb" : "none", flexShrink: 0, ...style }}>
    {prefix && <span>{prefix}</span>}
    <div style={{ flex: 1, minWidth: 0 }}>
      {title && <h2 style={{ fontSize: 16, fontWeight: 600, color: "#222222", margin: 0, lineHeight: 1.3 }}>{title}</h2>}
      {subtitle && <p style={{ fontSize: 13, color: "#717171", margin: "2px 0 0" }}>{subtitle}</p>}
      {caption && <p style={{ fontSize: 12, color: "#b0b0b0", margin: "2px 0 0" }}>{caption}</p>}
      {children}
    </div>
    {actionElement}
    {isClosable && (
      <button onClick={onClose} style={{ border: "none", background: "none", cursor: "pointer", padding: 4, color: "#717171", display: "flex", alignItems: "center", borderRadius: 6, flexShrink: 0 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    )}
  </div>
);

export const ModalBodyV2 = ({ children, isScrollable = true, style }) => (
  <div style={{ padding: "16px 20px", flex: 1, overflowY: isScrollable ? "auto" : "visible", ...style }}>{children}</div>
);

export const ModalFooterV2 = ({ children, hasSeparator = true, style }) => (
  <div style={{ padding: "12px 20px", borderTop: hasSeparator ? "1px solid #ebebeb" : "none", display: "flex", justifyContent: "flex-end", gap: 8, flexShrink: 0, ...style }}>{children}</div>
);

export const Popover = ({ children }) => children;

// Context providers (no-ops for preview)
export const DSProvider = ({ children }) => children;
export const DSContext = React.createContext({});
export const useDSContext = () => ({});
export const KeyboardShortcutsProvider = ({ children }) => children;
export const KeyboardShortcutsContext = React.createContext({});
export const useKeyboardShortcutsContext = () => ({});
export const useKeyboardShortcuts = () => {};
export const getGlobalColorTokenHexCode = () => "#000000";

// DragAndDrop stub
export const DragAndDropList = ({ children }) => <div>{children}</div>;

// Remaining stubs
export const AIPromptBoxV2 = ({ placeholder }) => <div style={{ border: "1px solid #d1d5db", borderRadius: 8, padding: 12 }}>{placeholder || "AI Prompt"}</div>;
export const EmojiPicker = () => <button style={{ fontSize: 20 }}>😊</button>;
export const IconPicker = () => <button style={{ padding: 8, border: "1px solid #d1d5db", borderRadius: 8 }}>🎨 Pick icon</button>;
`;

const DS_ICONS_STUB = `
// Stub implementations of @toddle-edu/ds-icons
import React from "react";

// Generic icon paths by semantic name (fallback for any unknown icon)
const ICON_PATHS = {
  home: "M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10",
  edit: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  delete: "M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9",
  add: "M12 5v14M5 12h14",
  close: "M18 6L6 18M6 6l12 12",
  check: "M20 6L9 17l-5-5",
  arrowback: "M19 12H5M12 19l-7-7 7-7",
  arrowforward: "M5 12h14M12 5l7 7-7 7",
  arrowup: "M12 19V5M5 12l7-7 7 7",
  arrowdown: "M12 5v14M5 12l7 7 7-7",
  arrowleft: "M19 12H5M12 19l-7-7 7-7",
  arrowright: "M5 12h14M12 5l7 7-7 7",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  person: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  morevert: "M12 5v.01M12 12v.01M12 19v.01",
  morehoriz: "M5 12v.01M12 12v.01M19 12v.01",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  sort: "M3 6h18M3 12h12M3 18h6",
  download: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
  upload: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
  copy: "M20 9h-9a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-9a2 2 0 00-2-2zM5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1",
  info: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 16v-4M12 8h.01",
  warning: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
  notification: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  calendar: "M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18",
  link: "M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71",
  lock: "M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  menu: "M3 12h18M3 6h18M3 18h18",
  refresh: "M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  visibility: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z",
  visibilityoff: "M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22",
  dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  attach: "M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48",
  chat: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  folder: "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z",
  image: "M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM21 15l-5-5L5 21",
  check_circle: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3",
  plus_circle: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 8v8M8 12h8",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  book: "M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 004 17V4.5A2.5 2.5 0 016.5 2H20v20H6.5",
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z",
  tag: "M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01",
  clock: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z",
  heart: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
  share: "M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13",
  external: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3",
  flag: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7",
  globe: "M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  list_view: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  play: "M5 3l14 9-14 9V3z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  stop: "M6 6h12v12H6z",
  mic: "M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8",
  video: "M23 7l-7 5 7 5V7zM1 5h15a2 2 0 012 2v10a2 2 0 01-2 2H1a2 2 0 01-2-2V7a2 2 0 012-2",
  maximize: "M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3",
  minimize: "M8 3v3a2 2 0 01-2 2H3m18 0h-3a2 2 0 01-2-2V3m0 18v-3a2 2 0 012-2h3M3 16h3a2 2 0 012 2v3",
  chart: "M18 20V10M12 20V4M6 20v-6",
  pie: "M21.21 15.89A10 10 0 118 2.83M22 12A10 10 0 0012 2v10z",
  checklist: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  sparkle: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z",
};

const getPathForName = (name) => {
  const lower = name.toLowerCase().replace(/outlined|filled|duotone|bold|icon$/g, "").replace(/[^a-z]/g, "");
  for (const [key, path] of Object.entries(ICON_PATHS)) {
    if (lower.includes(key) || key.includes(lower)) return path;
  }
  // Generic fallback: a circle
  return "M12 22a10 10 0 100-20 10 10 0 000 20z";
};

const makeIcon = (name, pathD) => {
  const Icon = ({ size = "small", variant = "default", style, className, ...rest }) => {
    const dim = { "xxxx-small": 12, "xxx-small": 14, "xx-small": 16, "x-small": 18, small: 20, medium: 24, large: 28 }[size] || 20;
    const color = { default: "#222222", subtle: "#717171", on: "#fff", success: "#23856d", warning: "#BF8000", critical: "#d33852", link: "#008392" }[variant] || "#222222";
    return React.createElement("svg", { width: dim, height: dim, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", style, className, "aria-hidden": true, ...rest },
      React.createElement("path", { d: pathD })
    );
  };
  Icon.displayName = name;
  return Icon;
};

// Create a Proxy that auto-generates any icon by name
const iconCache = {};
const iconProxyHandler = {
  get(target, prop) {
    if (prop in target) return target[prop];
    if (typeof prop !== "string") return undefined;
    if (!iconCache[prop]) {
      iconCache[prop] = makeIcon(prop, getPathForName(prop));
    }
    return iconCache[prop];
  }
};

// Named exports for the most common icons (ensures they import cleanly)
export const HomeOutlined = makeIcon("HomeOutlined", ICON_PATHS.home);
export const EditOutlined = makeIcon("EditOutlined", ICON_PATHS.edit);
export const DeleteOutlined = makeIcon("DeleteOutlined", ICON_PATHS.delete);
export const SearchOutlined = makeIcon("SearchOutlined", ICON_PATHS.search);
export const SettingsOutlined = makeIcon("SettingsOutlined", ICON_PATHS.settings);
export const AddOutlined = makeIcon("AddOutlined", ICON_PATHS.add);
export const CloseOutlined = makeIcon("CloseOutlined", ICON_PATHS.close);
export const CheckOutlined = makeIcon("CheckOutlined", ICON_PATHS.check);
export const ArrowBackOutlined = makeIcon("ArrowBackOutlined", ICON_PATHS.arrowback);
export const ArrowForwardOutlined = makeIcon("ArrowForwardOutlined", ICON_PATHS.arrowforward);
export const ArrowUpOutlined = makeIcon("ArrowUpOutlined", ICON_PATHS.arrowup);
export const ArrowDownOutlined = makeIcon("ArrowDownOutlined", ICON_PATHS.arrowdown);
export const StarOutlined = makeIcon("StarOutlined", ICON_PATHS.star);
export const PersonOutlined = makeIcon("PersonOutlined", ICON_PATHS.person);
export const MoreVertOutlined = makeIcon("MoreVertOutlined", ICON_PATHS.morevert);
export const MoreHorizOutlined = makeIcon("MoreHorizOutlined", ICON_PATHS.morehoriz);
export const FilterOutlined = makeIcon("FilterOutlined", ICON_PATHS.filter);
export const SortOutlined = makeIcon("SortOutlined", ICON_PATHS.sort);
export const DownloadOutlined = makeIcon("DownloadOutlined", ICON_PATHS.download);
export const UploadOutlined = makeIcon("UploadOutlined", ICON_PATHS.upload);
export const CopyOutlined = makeIcon("CopyOutlined", ICON_PATHS.copy);
export const InfoOutlined = makeIcon("InfoOutlined", ICON_PATHS.info);
export const WarningOutlined = makeIcon("WarningOutlined", ICON_PATHS.warning);
export const NotificationOutlined = makeIcon("NotificationOutlined", ICON_PATHS.notification);
export const CalendarOutlined = makeIcon("CalendarOutlined", ICON_PATHS.calendar);
export const LinkOutlined = makeIcon("LinkOutlined", ICON_PATHS.link);
export const LockOutlined = makeIcon("LockOutlined", ICON_PATHS.lock);
export const MailOutlined = makeIcon("MailOutlined", ICON_PATHS.mail);
export const MenuOutlined = makeIcon("MenuOutlined", ICON_PATHS.menu);
export const RefreshOutlined = makeIcon("RefreshOutlined", ICON_PATHS.refresh);
export const SendOutlined = makeIcon("SendOutlined", ICON_PATHS.send);
export const VisibilityOutlined = makeIcon("VisibilityOutlined", ICON_PATHS.visibility);
export const VisibilityOffOutlined = makeIcon("VisibilityOffOutlined", ICON_PATHS.visibilityoff);
export const DashboardOutlined = makeIcon("DashboardOutlined", ICON_PATHS.dashboard);
export const CodeBlockOutlined = makeIcon("CodeBlockOutlined", ICON_PATHS.code);
export const AttachFileOutlined = makeIcon("AttachFileOutlined", ICON_PATHS.attach);
export const ChatOutlined = makeIcon("ChatOutlined", ICON_PATHS.chat);
export const FolderOutlined = makeIcon("FolderOutlined", ICON_PATHS.folder);
export const ImageOutlined = makeIcon("ImageOutlined", ICON_PATHS.image);
export const UserOutlined = makeIcon("UserOutlined", ICON_PATHS.user);
export const UsersOutlined = makeIcon("UsersOutlined", ICON_PATHS.users);
export const BookOutlined = makeIcon("BookOutlined", ICON_PATHS.book);
export const BookmarkOutlined = makeIcon("BookmarkOutlined", ICON_PATHS.bookmark);
export const TagOutlined = makeIcon("TagOutlined", ICON_PATHS.tag);
export const ClockOutlined = makeIcon("ClockOutlined", ICON_PATHS.clock);
export const EyeOutlined = makeIcon("EyeOutlined", ICON_PATHS.eye);
export const HeartOutlined = makeIcon("HeartOutlined", ICON_PATHS.heart);
export const ShareOutlined = makeIcon("ShareOutlined", ICON_PATHS.share);
export const ExternalLinkOutlined = makeIcon("ExternalLinkOutlined", ICON_PATHS.external);
export const FlagOutlined = makeIcon("FlagOutlined", ICON_PATHS.flag);
export const GlobeOutlined = makeIcon("GlobeOutlined", ICON_PATHS.globe);
export const GridOutlined = makeIcon("GridOutlined", ICON_PATHS.grid);
export const ListViewOutlined = makeIcon("ListViewOutlined", ICON_PATHS.list_view);
export const LogoutOutlined = makeIcon("LogoutOutlined", ICON_PATHS.logout);
export const ChartOutlined = makeIcon("ChartOutlined", ICON_PATHS.chart);
export const ChecklistOutlined = makeIcon("ChecklistOutlined", ICON_PATHS.checklist);
export const SparkleOutlined = makeIcon("SparkleOutlined", ICON_PATHS.sparkle);

// Filled versions
export const HomeFilled = makeIcon("HomeFilled", ICON_PATHS.home);
export const StarFilled = makeIcon("StarFilled", ICON_PATHS.star);
export const CheckCircleFilled = makeIcon("CheckCircleFilled", ICON_PATHS.check_circle);
export const AddCircleFilled = makeIcon("AddCircleFilled", ICON_PATHS.plus_circle);
export const DeleteFilled = makeIcon("DeleteFilled", ICON_PATHS.delete);
export const PersonFilled = makeIcon("PersonFilled", ICON_PATHS.person);
export const NotificationFilled = makeIcon("NotificationFilled", ICON_PATHS.notification);

// Type stubs
export const SystemIconProps = {};
export const BrandIconProps = {};
export const ColoredIconProps = {};
export const SystemIconSizes = {};
export const DuoToneIconProps = {};
export const BrandIcons = {};
export const ColoredIcons = {};
export const DuoToneIcons = {};
export const Icons3d = {};
export const FilledIcons = { HomeFilled, StarFilled, CheckCircleFilled, AddCircleFilled, DeleteFilled };
export const OutlinedIcons = { HomeOutlined, EditOutlined, DeleteOutlined, SearchOutlined, SettingsOutlined, AddOutlined, CloseOutlined, CheckOutlined };
`;

const DS_THEME_STUB = `
// Stub implementations of @toddle-edu/ds-theme
// Colors match the real @toddle-edu/ds-theme token values
export const colors = {
  // Base palette
  black: "#000000",
  white: "#ffffff",
  neutral200: "#222222",
  neutral300: "#484848",
  neutral400: "#717171",
  neutral500: "#b0b0b0",
  neutral600: "#dbdbdb",
  neutral700: "#ebebeb",
  neutral800: "#f2f2f2",
  neutral900: "#f9f9f9",
  red42: "#af273e",
  red52: "#d33852",
  red66: "#f75961",
  blue400: "#008392",
  blue500: "#05b2c7",
  blue950: "#ebfcff",
  teal400: "#23856d",
  teal500: "#2eaa8b",
  teal950: "#ebfffa",
  yellow400: "#BF8000",
  yellow500: "#ffab00",
  yellow950: "#fff9eb",
  violet500: "#6464dc",
  // Text
  textDefault: "#222222",
  textSubtle: "#717171",
  textDisabled: "#b0b0b0",
  textOn: "#ffffff",
  textCritical: "#d33852",
  textSuccess: "#23856d",
  textWarning: "#BF8000",
  textLink: "#008392",
  textPlaceholder: "#b0b0b0",
  // Surfaces
  surfaceWhite: "#ffffff",
  surfaceSubtle: "#f9f9f9",
  surfaceDefault: "#f2f2f2",
  surfaceDark: "#222222",
  surfaceSuccess: "#ebfffa",
  surfaceWarning: "#fff9eb",
  surfaceError: "#fff5f7",
  surfaceLink: "#ebfcff",
  // Borders
  borderDefault: "#dbdbdb",
  borderSubtle: "#ebebeb",
  borderHover: "#b0b0b0",
  borderActive: "#484848",
  borderCritical: "#f75961",
  borderSuccess: "#2eaa8b",
  borderSelected: "#008392",
  // Interactive
  interactiveOneDefault: "#d33852",
  interactiveOneHover: "#af273e",
  interactiveTwoDefault: "#008392",
  interactiveTwoHover: "#016273",
  interactiveThreeDefault: "#6464dc",
  interactiveThreeHover: "#5050c5",
  interactiveFourDefault: "#222222",
  interactiveFourHover: "#000000",
  // Icons
  iconDefault: "#222222",
  iconSubtle: "#717171",
  iconDisabled: "#b0b0b0",
  iconOn: "#ffffff",
};

export const fontStyles = {
  regular: { fontFamily: "'Nunito Sans', 'Inter', sans-serif", fontWeight: 400 },
  medium: { fontFamily: "'Nunito Sans', 'Inter', sans-serif", fontWeight: 500 },
  demiBold: { fontFamily: "'Nunito Sans', 'Inter', sans-serif", fontWeight: 600 },
  bold: { fontFamily: "'Nunito Sans', 'Inter', sans-serif", fontWeight: 700 },
};

export const colorTokens = {};
export const fontSizes = { "size-25": "10px", "size-50": "11px", "size-75": "12px", "size-100": "13px", "size-200": "14px", "size-300": "16px", "size-400": "18px", "size-500": "20px", "size-600": "24px", "size-700": "28px", "size-800": "32px" };
export const lineHeight = { "00": "1", "50": "1.2", "100": "1.4", "200": "1.5", "300": "1.6" };
export const fontWeight = { "weight-400": 400, "weight-500": 500, "weight-600": 600, "weight-700": 700 };
export const densityTokens = {
  scaled: { "scaled-400": "32px", "scaled-200": "16px", "scaled-100": "8px", "scaled-60": "4.8px", "scaled-40": "3.2px", "scaled-20": "1.6px", "scaled-0": "0px" },
  static: { "static-400": "32px", "static-200": "16px", "static-100": "8px", "static-60": "4.8px", "static-40": "3.2px", "static-20": "1.6px", "static-0": "0px" },
};
export const elevations = {
  "elevation-1R": { boxShadow: "4px 0 8px rgba(0,0,0,0.08)" },
  "elevation-1L": { boxShadow: "-4px 0 8px rgba(0,0,0,0.08)" },
  "elevation-2B": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
  "elevation-3B": { boxShadow: "0 8px 24px rgba(0,0,0,0.12)" },
  "elevation-4B": { boxShadow: "0 16px 48px rgba(0,0,0,0.16)" },
};
`;

const APP_ENTRY = `
import React from "react";
import App from "./App";
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"));
root.render(<App />);
`;

const DEFAULT_APP = `
import React, { useState } from "react";
import { ButtonV2, TextInputV2, AlertV2, TabsV2, TagV2, AvatarV2, CheckboxV2 } from "@toddle-edu/ds-web";
import { HomeOutlined, EditOutlined, StarOutlined } from "@toddle-edu/ds-icons";

export default function App() {
  return (
    <div style={{ padding: 32, maxWidth: 600, margin: "0 auto", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, color: "#111", marginBottom: 16 }}>
        Toddle Designer Preview
      </h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Describe what you want to build in the chat. Components will appear here.
      </p>
      <AlertV2
        type="info"
        variant="inline"
        title="Ready to design"
        message="Start a conversation to generate Toddle DS components."
      />
    </div>
  );
}
`;

export function SandpackDesignerPreview({
  code,
  showCode = false,
}: SandpackDesignerPreviewProps) {
  const [codeVisible, setCodeVisible] = useState(showCode);

  const files: Record<string, string> = {
    "/App.tsx": code || DEFAULT_APP,
    "/index.tsx": APP_ENTRY,
    // Sandpack resolves bare imports via /node_modules/<pkg>/package.json + main
    "/node_modules/@toddle-edu/ds-web/package.json": JSON.stringify({
      name: "@toddle-edu/ds-web",
      main: "./index.js",
      version: "0.0.0",
    }),
    "/node_modules/@toddle-edu/ds-web/index.js": DS_WEB_STUB,
    "/node_modules/@toddle-edu/ds-icons/package.json": JSON.stringify({
      name: "@toddle-edu/ds-icons",
      main: "./index.js",
      version: "0.0.0",
    }),
    "/node_modules/@toddle-edu/ds-icons/index.js": DS_ICONS_STUB,
    "/node_modules/@toddle-edu/ds-theme/package.json": JSON.stringify({
      name: "@toddle-edu/ds-theme",
      main: "./index.js",
      version: "0.0.0",
    }),
    "/node_modules/@toddle-edu/ds-theme/index.js": DS_THEME_STUB,
  };

  return (
    <div className="flex h-full flex-col">
      {/* Toggle code/preview */}
      <div className="flex items-center gap-2 border-b border-border/50 bg-background px-3 py-1.5">
        <button
          type="button"
          onClick={() => setCodeVisible(false)}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            !codeVisible
              ? "bg-accent text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Preview
        </button>
        <button
          type="button"
          onClick={() => setCodeVisible(true)}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            codeVisible
              ? "bg-accent text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Code
        </button>
      </div>

      <div className="flex-1 overflow-hidden" style={{ display: "flex", flexDirection: "column" }}>
        <SandpackProvider
          template="react-ts"
          files={files}
          customSetup={{
            dependencies: {
              react: "^18.2.0",
              "react-dom": "^18.2.0",
            },
          }}
          options={{
            externalResources: [
              "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
            ],
          }}
          style={{ height: "100%", display: "flex", flexDirection: "column" }}
        >
          {codeVisible ? (
            <SandpackCodeEditor
              showLineNumbers
              showTabs={false}
              style={{ flex: 1, minHeight: 0 }}
            />
          ) : (
            <SandpackPreviewPane
              showOpenInCodeSandbox={false}
              showRefreshButton
              style={{ flex: 1, minHeight: 0 }}
            />
          )}
        </SandpackProvider>
      </div>
    </div>
  );
}
