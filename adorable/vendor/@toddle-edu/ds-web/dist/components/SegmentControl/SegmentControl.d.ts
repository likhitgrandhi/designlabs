import React from "react";
import { Extends, SizeType, ThemeType } from "../../Utils/commonTypes";
export declare type Options = {
    value: string;
    label: string;
    count?: number;
    icon?: React.ReactElement;
    tooltip?: string | React.ReactElement;
    overflowTooltip?: string | React.ReactElement;
};
declare type TextSegmentControlSize = Extends<SizeType, "medium" | "large">;
declare type IconSegmentControlSize = Extends<SizeType, "medium" | "large">;
declare type SegmentControlVariant = "text" | "icon";
declare type SegmentControlTabType = "fixed" | "flexible";
declare type SegmentControlSize = TextSegmentControlSize | IconSegmentControlSize;
export interface SegmentControlPropsV2 {
    options: Options[];
    onChange: (value: string) => void;
    value?: string;
    name?: string;
    size?: SegmentControlSize;
    variant?: SegmentControlVariant;
    testId?: string;
    width?: string;
    theme?: ThemeType;
    type?: SegmentControlTabType;
    "aria-label"?: string;
    "aria-labelledby"?: string;
}
export declare const SegmentControlV2: (props: SegmentControlPropsV2) => JSX.Element;
export {};
