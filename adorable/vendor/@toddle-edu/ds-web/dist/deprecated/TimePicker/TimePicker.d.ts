import React from "react";
import moment from "moment";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { TimePickerPropsV2 } from "../TimePickerV2";
import { TimePickerPropsV3 } from "../../components/TimePicker";
export interface TimePickerProps {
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
declare const TimePickerSelector: (props: (TimePickerProps | TimePickerPropsV2 | TimePickerPropsV3) & WithDsVersionProp & {
    useNewV3?: boolean;
}) => JSX.Element;
export { TimePickerSelector as TimePicker };
