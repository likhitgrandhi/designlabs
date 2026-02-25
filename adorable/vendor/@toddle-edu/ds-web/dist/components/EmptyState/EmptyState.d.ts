import React from "react";
export interface EmptyStatePropsV2 {
    title?: string;
    titleStyle?: React.CSSProperties;
    subtitle?: string;
    subtitleStyle?: React.CSSProperties;
    illustration: Required<string>;
    primaryButton?: React.ReactElement;
    secondaryButton?: React.ReactElement;
    testId?: string;
}
export declare function EmptyStateV2({ title, titleStyle, subtitle, subtitleStyle, illustration, primaryButton, secondaryButton, }: EmptyStatePropsV2): JSX.Element;
