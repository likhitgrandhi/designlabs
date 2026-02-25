import React from "react";
export interface LabelProps extends Omit<React.HTMLProps<HTMLLabelElement>, "size" | "prefix"> {
    id?: string;
    label: string;
    subText?: string;
    suffix?: React.ReactElement;
    size?: "large" | "medium" | "small";
    htmlFor?: string;
    prefix?: React.ReactElement;
    titleSuffix?: React.ReactElement;
}
export declare const Label: ({ label, subText, suffix, size, prefix, titleSuffix, ...rest }: LabelProps) => JSX.Element | null;
