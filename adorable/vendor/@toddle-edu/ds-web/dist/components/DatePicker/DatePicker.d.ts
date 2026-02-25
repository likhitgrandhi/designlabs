import React from "react";
import moment from "moment";
import { PickerPlacement } from "../../Utils/commonTypes";
export declare type DatePickerType = "date" | "month" | "year" | "week" | "range";
export declare type DatePickerVariantType = "inline" | "outlined";
export declare type DatePickerSizeType = "medium" | "large";
export interface DatePickerPropsV3 {
    picker?: DatePickerType;
    format?: string;
    value?: moment.Moment | null;
    label?: string;
    subText?: string;
    labelSuffix?: React.ReactElement;
    labelPrefix?: React.ReactElement;
    titleSuffix?: React.ReactElement;
    variant?: DatePickerVariantType;
    size?: DatePickerSizeType;
    isClearable?: boolean;
    disabled?: boolean;
    disabledDays?: Array<number>;
    minDate?: moment.Moment | null;
    maxDate?: moment.Moment | null;
    startDate?: moment.Moment | null;
    endDate?: moment.Moment | null;
    hasError?: boolean;
    onChange?: (value1: moment.Moment | null, value2?: moment.Moment | null, action?: {
        changeType: DatePickerType;
    }) => void;
    children?: React.ReactElement;
    inputReadOnly?: boolean;
    showDay?: boolean;
    showTimePicker?: boolean;
    testId?: string;
    initialTime?: moment.Moment;
    customDefaultString?: string;
    allowYearSelection?: boolean;
    showIcon?: boolean;
    placement?: PickerPlacement;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    onStartDateChange?: (value?: moment.Moment | null) => void;
    onEndDateChange?: (value?: moment.Moment | null) => void;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
    "aria-required"?: boolean;
}
export interface DateRangeInfo {
    start: moment.Moment | null;
    end: moment.Moment | null;
}
export declare const iconSizeMap: {
    small: string;
    medium: string;
    large: string;
};
export declare const getPrefixIconMapping: (size: DatePickerSizeType, variant: DatePickerVariantType, open: boolean, isFocused: boolean, isDisabled: boolean) => {
    date: JSX.Element;
    month: JSX.Element;
    year: JSX.Element;
    week: JSX.Element;
    range: JSX.Element;
};
export declare const DatePickerV3: React.ForwardRefExoticComponent<DatePickerPropsV3 & React.RefAttributes<unknown>>;
