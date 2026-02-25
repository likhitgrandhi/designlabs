export const buttonClassMap = {
    primary: {
        fill: "bg-interactive-primary text-reverse hover:bg-interactive-primary-hover focus-visible:bg-interactive-primary-hover",
        outlined: "",
        plain: "",
        inline: "", // No classes for inline type
    },
    neutral: {
        fill: "bg-interactive-neutral text-reverse hover:bg-interactive-neutral-hover focus-visible:bg-interactive-neutral-hover",
        outlined: "bg-surface-primary-enabled border border-1 border-secondary text-primary hover:bg-surface-primary-hover hover:border-hover focus-visible:bg-surface-primary-hover focus-visible:border-hover",
        plain: "text-primary hover:text-primary hover:bg-surface-primary-hover focus-visible:text-primary focus-visible:bg-surface-primary-hover",
        inline: "inline-block text-secondary hover:text-primary focus-visible:text-primary underline ", // No classes for inline type
    },
    progressive: {
        fill: "bg-interactive-semantic-info text-reverse hover:bg-interactive-semantic-info-hover focus-visible:bg-interactive-semantic-info-hover",
        outlined: "",
        plain: "",
        inline: "inline-block text-semantic-info hover:text-interactive-semantic-info-hover focus-visible:text-interactive-semantic-info-hover ",
    },
    destructive: {
        fill: "bg-interactive-semantic-error text-reverse hover:bg-interactive-semantic-error-hover focus-visible:bg-interactive-semantic-error-hover",
        outlined: "",
        plain: "",
        inline: "inline-block text-semantic-error hover:text-interactive-semantic-error-hover focus-visible:text-interactive-semantic-error-hover ",
    },
    "toddle-buddy": {
        fill: "bg-[var(--purple-400)] text-reverse hover:bg-[var(--purple-300)] focus-visible:bg-[var(--purple-300)]",
        outlined: "",
        plain: "",
        inline: "",
    },
};
export const buttonClassMapDisabled = {
    fill: "bg-surface-primary-disabled text-disabled",
    outlined: "bg-surface-primary-disabled text-disabled border border-1 border-disabled",
    plain: "bg-none text-disabled ",
    inline: "text-disabled",
};
export const buttonClassMapActivated = {
    primary: {
        fill: "bg-interactive-primary-hover text-reverse",
        outlined: "",
        plain: "",
        inline: "", // No classes for inline type
    },
    neutral: {
        fill: "bg-interactive-neutral-hover text-reverse",
        outlined: "bg-surface-primary-active border border-1 border-active text-primary",
        plain: "bg-surface-primary-active text-primary",
        inline: "inline-block text-primary underline", // No classes for inline type
    },
    progressive: {
        fill: "bg-interactive-semantic-info-hover text-reverse",
        outlined: "",
        plain: "",
        inline: "inline-block text-primary",
    },
    destructive: {
        fill: "bg-interactive-semantic-error-hover text-reverse",
        outlined: "",
        plain: "",
        inline: "inline-block text-primary",
    },
    "toddle-buddy": {
        fill: "bg-[var(--purple-300)] text-reverse",
        outlined: "",
        plain: "",
        inline: "",
    },
};
export const buttonTypographyMap = {
    large: "text-label-l",
    medium: "text-label",
    small: "text-label-s",
    "x-small": "text-label-xs",
};
export const iconVariantMapForButton = {
    primary: {
        fill: "icon-reverse",
        outlined: "",
        plain: "",
        inline: "", // No classes for inline type
    },
    neutral: {
        fill: "icon-reverse",
        outlined: "icon-primary",
        plain: "icon-primary",
        inline: "", // No classes for inline type
    },
    progressive: {
        fill: "icon-reverse",
        outlined: "icon-semantic-info",
        plain: "",
        inline: "icon-semantic-info",
    },
    destructive: {
        fill: "icon-reverse",
        outlined: "icon-semantic-error",
        plain: "",
        inline: "icon-semantic-error",
    },
    "toddle-buddy": {
        fill: "icon-reverse",
        outlined: "",
        plain: "",
        inline: "",
    },
};
export const iconVariantMapForButtonActivated = {
    primary: {
        fill: "icon-reverse",
        outlined: "",
        plain: "",
        inline: "", // No classes for inline type
    },
    neutral: {
        fill: "icon-reverse",
        outlined: "icon-primary",
        plain: "icon-primary",
        inline: "", // No classes for inline type
    },
    progressive: {
        fill: "icon-reverse",
        outlined: "icon-semantic-info",
        plain: "",
        inline: "icon-primary",
    },
    destructive: {
        fill: "icon-reverse",
        outlined: "icon-semantic-error",
        plain: "",
        inline: "icon-primary",
    },
    "toddle-buddy": {
        fill: "icon-reverse",
        outlined: "",
        plain: "",
        inline: "",
    },
};
//Icon Button Begins:
export const iconButtonV2ClassMap = {
    primary: {
        fill: "bg-interactive-primary hover:bg-interactive-primary-hover focus-visible:bg-interactive-primary-hover",
        outlined: "",
        plain: "", // No classes for plain type
    },
    neutral: {
        fill: "",
        outlined: "bg-surface-primary-enabled border border-1 border-secondary hover:bg-surface-primary-hover hover:border-hover focus-visible:bg-surface-primary-hover focus-visible:border-hover",
        plain: "hover:bg-surface-primary-hover focus-visible:bg-surface-primary-hover",
    },
    progressive: {
        fill: "bg-interactive-semantic-info hover:bg-interactive-semantic-info-hover focus-visible:bg-interactive-semantic-info-hover",
        outlined: "",
        plain: "", // No classes for plain type
    },
    destructive: {
        fill: "bg-interactive-semantic-error hover:bg-interactive-semantic-error-hover focus-visible:bg-interactive-semantic-error-hover",
        outlined: "",
        plain: "", // No classes for plain type
    },
};
export const iconButtonV2ClassMapActivated = {
    primary: {
        fill: "bg-interactive-primary-hover",
        outlined: "",
        plain: "", // No classes for plain type
    },
    neutral: {
        fill: "",
        outlined: "bg-surface-primary-active border-1 border-active",
        plain: "bg-surface-primary-active",
    },
    progressive: {
        fill: "bg-interactive-semantic-info-hover",
        outlined: "",
        plain: "", // No classes for plain type
    },
    destructive: {
        fill: "bg-interactive-semantic-error-hover",
        outlined: "",
        plain: "", // No classes for plain type
    },
};
export const iconButtonV2ClassMapDisabled = {
    fill: "bg-surface-primary-disabled",
    outlined: "bg-surface-primary-disabled border border-1 border-secondary",
    plain: "bg-none",
};
export const iconVariantForIconButtonV2 = {
    primary: {
        fill: "icon-reverse",
        outlined: "",
        plain: "", // No classes for plain type
    },
    neutral: {
        fill: "",
        outlined: "icon-primary group-hover/btn:icon-hover focus-visible:icon-hover",
        plain: "icon-primary group-hover/btn:icon-hover focus-visible:icon-hover",
    },
    progressive: {
        fill: "icon-reverse",
        outlined: "",
        plain: "", // No classes for plain type
    },
    destructive: {
        fill: "icon-reverse",
        outlined: "",
        plain: "", // No classes for plain type
    },
};
export const iconVariantForIconButtonV2Activated = {
    primary: {
        fill: "icon-reverse",
        outlined: "",
        plain: "", // No classes for plain type
    },
    neutral: {
        fill: "",
        outlined: "icon-active",
        plain: "icon-active",
    },
    progressive: {
        fill: "icon-reverse",
        outlined: "",
        plain: "", // No classes for plain type
    },
    destructive: {
        fill: "icon-reverse",
        outlined: "",
        plain: "", // No classes for plain type
    },
};
//# sourceMappingURL=ButtonV2CommonStyles.js.map