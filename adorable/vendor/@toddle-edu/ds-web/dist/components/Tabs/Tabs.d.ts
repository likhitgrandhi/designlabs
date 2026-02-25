import React from "react";
declare type TabOption = {
    value: string;
    label?: string;
    customComponent?: React.ReactElement;
    customTestId?: string;
    disabled?: boolean;
    disabledTooltip?: string;
    prefix?: React.ReactElement;
    suffix?: React.ReactElement;
    "aria-controls"?: string;
};
declare type TabsType = "fixed" | "flexible";
declare type TabsVariant = "inline" | "container";
export interface TabsPropsV2 {
    options: TabOption[];
    onChange: (value: string, event?: any) => void;
    value?: string;
    name?: string;
    type?: TabsType;
    hasSeparator?: boolean;
    variant?: TabsVariant;
    testId?: string;
    containerStyle?: React.CSSProperties;
    wrapperRef?: React.RefObject<HTMLDivElement>;
    size?: "medium" | "large";
    theme?: "light" | "dark";
    "aria-label"?: string;
    "aria-labelledby"?: string;
}
export declare const TabsV2: (props: TabsPropsV2) => JSX.Element;
export {};
