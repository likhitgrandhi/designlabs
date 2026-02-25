import React from "react";
import { Moment } from "moment";
import { PickerPlacement } from "../../Utils/commonTypes";
export declare type TimePickerType = "time" | "range";
export interface TimePickerPropsV3 {
    picker?: TimePickerType;
    label?: string;
    subText?: string;
    labelSuffix?: React.ReactElement;
    labelPrefix?: React.ReactElement;
    titleSuffix?: React.ReactElement;
    value?: Moment | null;
    startTime?: Moment | null;
    endTime?: Moment | null;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    onChange?: (value: Moment | null) => void;
    children?: React.ReactElement;
    disabled?: boolean;
    showIcon?: boolean;
    isClearable?: boolean;
    hasError?: boolean;
    variant?: "outlined" | "inline";
    placement?: PickerPlacement;
    onStartTimeChange?: (value: Moment | null) => void;
    onEndTimeChange?: (value: Moment | null) => void;
    testId?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
    "aria-required"?: boolean;
}
export interface TimeRange {
    start: Moment | null;
    end: Moment | null;
}
export declare const TimePickerV3: React.ForwardRefExoticComponent<TimePickerPropsV3 & React.RefAttributes<unknown>>;
