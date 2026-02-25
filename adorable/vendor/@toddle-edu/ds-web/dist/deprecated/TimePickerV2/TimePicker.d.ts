import React from "react";
import moment from "moment";
export interface TimePickerPropsV2 {
    label?: string;
    value?: moment.Moment;
    size?: "medium" | "large";
    startTime?: moment.Moment;
    onChange?: (value?: moment.Moment) => void;
    disabled?: boolean;
    showIcon?: boolean;
    children?: React.ReactElement;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    isClearable?: boolean;
    minutesStep?: number;
    hasError?: boolean;
    maxTime?: moment.Moment;
    minTime?: moment.Moment;
    testId?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
    "aria-required"?: boolean;
}
export declare const TimePickerV2: ({ size, label, value, startTime, onChange, disabled, showIcon, children, getPopupContainer, isClearable, minutesStep, hasError, maxTime, minTime, testId, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedBy, "aria-required": ariaRequired, }: TimePickerPropsV2) => JSX.Element;
