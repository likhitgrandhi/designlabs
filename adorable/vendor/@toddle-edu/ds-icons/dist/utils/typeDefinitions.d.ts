import { Ref, CSSProperties } from "react";
export declare type SystemIconSizes = "small" | "x-small" | "xx-small" | "xxx-small" | "xxxx-small";
export declare type ColoredIconSizes = "xx-small" | "xxx-small" | "small" | "x-small" | "medium" | "large" | "x-large";
export declare type SystemIconVariants = "default" | "subtle" | "on" | "success" | "warning" | "critical" | "link" | "dark-subtle" | "dark-default";
export interface SystemIconProps extends React.SVGProps<SVGElement> {
    size?: SystemIconSizes;
    variant?: SystemIconVariants;
    disabled?: boolean;
    iconWeight?: "normal" | "bold" | "extra-bold";
    theme?: "light" | "dark";
    ref?: Ref<SVGElement>;
    overrideVariantStyles?: boolean;
}
export interface ColoredIconProps extends React.SVGProps<SVGElement> {
    size?: ColoredIconSizes;
    ref?: Ref<SVGElement>;
}
export interface BrandIconProps extends React.SVGProps<SVGElement> {
    size?: ColoredIconSizes;
    ref?: Ref<SVGElement>;
}
export declare type DuotoneIconShadeColors = {
    dark: string;
    light: string;
    background: string;
};
export declare type DuotoneIconColors = "neutral" | "blue" | "pink" | "teal" | "violet" | "yellow";
export interface DuoToneIconProps extends React.SVGProps<SVGSVGElement> {
    color?: DuotoneIconColors;
    hasBackground?: boolean;
    containerStyle?: CSSProperties;
}
