import React from "react";
import { Extends, SizeType, ThemeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { SegmentControlPropsV2 } from "../../components/SegmentControl";
export declare type Options = {
    value: string;
    label: string;
    count?: number;
    icon?: React.ReactElement;
    tooltip?: string | React.ReactElement;
    overflowTooltip?: string | React.ReactElement;
};
declare type TextSegmentControlSize = Extends<SizeType, "medium" | "large" | "x-large">;
declare type IconSegmentControlSize = Extends<SizeType, "medium" | "large">;
declare type SegmentControlVariant = "text" | "icon";
declare type SegmentControlTabType = "fixed" | "flexible";
declare type SegmentControlSize = TextSegmentControlSize | IconSegmentControlSize;
export interface SegmentControlProps {
    options: Options[];
    onChange: (value: string) => void;
    value?: string;
    name?: string;
    defaultSelectedTab?: string;
    size?: SegmentControlSize;
    variant?: SegmentControlVariant;
    testId?: string;
    width?: string;
    theme?: ThemeType;
    type?: SegmentControlTabType;
    "aria-label"?: string;
    "aria-labelledby"?: string;
}
export interface LegacySegmentControlProps extends SegmentControlProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SegmentControlV2 component instead.
     */
    _legacy_size?: SegmentControlSize;
}
declare const SegmentControlSelector: (props: (SegmentControlProps | LegacySegmentControlProps | SegmentControlPropsV2) & WithDsVersionProp) => JSX.Element;
export { SegmentControlSelector as SegmentControl };
