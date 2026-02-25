import React from "react";
import { ThemeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { TabsPropsV2 } from "../../components/Tabs";
declare type TabOption = {
    value: string;
    label?: string;
    customComponent?: React.ReactElement;
    customTestId?: string;
    disabled?: boolean;
    suffix?: React.ReactElement;
};
declare type TabsType = "fixed" | "flexible";
declare type TabsVariant = "inline" | "container";
export interface TabsProps {
    options: TabOption[];
    onChange: (value: string) => void;
    value?: string;
    name?: string;
    type?: TabsType;
    hasSeparator?: boolean;
    theme?: ThemeType;
    variant?: TabsVariant;
    testId?: string;
    containerStyle?: React.CSSProperties;
    wrapperRef?: React.RefObject<HTMLDivElement>;
    "aria-label"?: string;
    "aria-labelledby"?: string;
}
declare const TabSelector: {
    (props: (TabsProps | TabsPropsV2) & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { TabSelector as Tabs };
