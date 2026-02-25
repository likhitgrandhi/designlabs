/// <reference types="react" />
export interface PreviewLoaderProps {
    progress?: number;
    size?: number;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-valuetext"?: string;
}
export declare const PreviewLoader: ({ progress, size, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-valuetext": ariaValueText, }: PreviewLoaderProps) => JSX.Element;
