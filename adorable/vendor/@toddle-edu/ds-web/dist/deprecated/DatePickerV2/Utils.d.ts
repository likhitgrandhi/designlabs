/// <reference types="react" />
import moment from "moment";
export declare const PLACEHOLDER_DATE = "2027-01-01";
export declare const PrevIcon: () => JSX.Element;
export declare const NextIcon: () => JSX.Element;
export declare const dateLongDateFormat: Map<string, string>;
export declare const TIME_PICKER_FORMATS: string[];
export declare const getFormat: (picker: string, defaultFormat?: string | undefined) => string | undefined;
export declare const compareTime: (time1: moment.Moment, time2: moment.Moment, compareFunc: (a: number, b: number) => boolean) => boolean;
export declare const getStart: (value: moment.Moment | null, minDate?: moment.Moment | null | undefined) => moment.Moment;
export declare const getEnd: (value: moment.Moment | null, maxDate?: moment.Moment | null | undefined) => moment.Moment;
export declare const onOpen: () => void;
export declare const addHoverStyles: (e: Event) => void;
export declare const removeHoverStyles: () => void;
export declare const handleHover: () => void;
