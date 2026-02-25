import React from "react";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { EmptyStatePropsV2 } from "../../components/EmptyState";
export interface EmptyStateProps {
    title?: string;
    titleStyle?: React.CSSProperties;
    subtitle?: string;
    subtitleStyle?: React.CSSProperties;
    size?: "large" | "small" | "horizontal-small";
    illustration: Required<string>;
    primaryButton?: React.ReactElement;
    secondaryButton?: React.ReactElement;
    testId?: string;
}
export interface LegacyEmptyStateProps extends EmptyStateProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the EmptyStateV2 component instead.
     */
    _legacy_size?: "large" | "small" | "horizontal-small";
}
declare const EmptyStateSelector: (props: (EmptyStateProps | LegacyEmptyStateProps | EmptyStatePropsV2) & WithDsVersionProp) => JSX.Element;
export { EmptyStateSelector as EmptyState };
