import { SystemIconSizes, ColoredIconSizes, SystemIconVariants, SystemIconProps, ColoredIconProps } from "./typeDefinitions";
import { DuotoneIconColors, DuotoneIconShadeColors } from "./typeDefinitions";
export declare const getIconSizeClasses: (size: SystemIconSizes | ColoredIconSizes) => string;
export declare const getIconVariantClasses: (variant: SystemIconVariants) => string;
export declare const getSystemIconClasses: ({ size, disabled, variant, theme, overrideVariantStyles, }: Pick<Required<SystemIconProps>, "size" | "variant" | "disabled" | "theme" | "overrideVariantStyles">) => string;
export declare const getColoredIconClasses: ({ size, }: Pick<Required<ColoredIconProps>, "size">) => string;
export declare const DuotoneIconShadeColorMap: Record<DuotoneIconColors, DuotoneIconShadeColors>;
