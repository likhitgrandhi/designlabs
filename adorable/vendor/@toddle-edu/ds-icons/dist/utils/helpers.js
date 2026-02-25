// import { SizeType } from "@toddle-edu/ds-web";
import cx from "classnames";
import { colors } from "@toddle-edu/ds-theme";
export const getIconSizeClasses = (size) => {
    const sizeMap = {
        "xxxx-small": "w-3 h-3",
        "xxx-small": "w-4 h-4",
        "xx-small": "w-5 h-5",
        "x-small": "w-6 h-6",
        small: "w-8 h-8",
        medium: "w-10 h-10",
        large: "w-12 h-12",
        "x-large": "w-14 h-14",
    };
    return sizeMap[size];
};
export const getIconVariantClasses = (variant) => {
    const variantMap = {
        default: "icon-primary",
        subtle: "icon-secondary",
        on: "icon-reverse",
        success: "icon-semantic-success",
        warning: "icon-semantic-warning",
        critical: "icon-semantic-error",
        link: "icon-semantic-info",
        // variant's below will be removed in the future as dependency of these values is not fixable with v1 components currently
        "dark-subtle": "text-iconOnSubtle",
        "dark-default": "text-iconOnDefault",
    };
    return variantMap[variant];
};
export const getSystemIconClasses = ({ size, disabled, variant, theme, overrideVariantStyles, }) => {
    const sizeClasses = getIconSizeClasses(size);
    const variantClasses = getIconVariantClasses(variant);
    return cx(sizeClasses, {
        "icon-disabled": disabled,
        [variantClasses]: !(disabled || overrideVariantStyles),
    });
};
export const getColoredIconClasses = ({ size, }) => {
    const sizeClasses = getIconSizeClasses(size);
    return cx(sizeClasses);
};
export const DuotoneIconShadeColorMap = {
    neutral: {
        dark: colors.neutral400,
        light: colors.neutral700,
        background: colors.neutral900,
    },
    blue: {
        dark: colors.blue500,
        light: colors.blue900,
        background: colors.decorativeSurfaceOneL,
    },
    pink: {
        dark: colors.pink500,
        light: colors.pink900,
        background: colors.decorativeSurfaceFourL,
    },
    teal: {
        dark: colors.teal500,
        light: colors.teal900,
        background: colors.decorativeSurfaceFiveL,
    },
    violet: {
        dark: colors.violet500,
        light: colors.violet900,
        background: colors.decorativeSurfaceTwoL,
    },
    yellow: {
        dark: colors.yellow500,
        light: colors.yellow900,
        background: colors.decorativeSurfaceThreeL,
    },
};
//# sourceMappingURL=helpers.js.map