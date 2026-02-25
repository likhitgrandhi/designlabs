import React from "react";
import { Extends, SizeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { TagPropsV2 } from "../../components/Tag";
export interface TagProps {
    size?: Extends<SizeType, "small" | "x-small" | "xx-small">;
    color?: "neutral" | "teal" | "blue" | "violet" | "yellow" | "pink";
    children: React.ReactNode;
    prefix?: React.ReactElement<any, any>;
    onClose?: React.MouseEventHandler;
    shouldTruncate?: boolean;
    testId?: string;
    /**
     * @deprecated This prop is a private prop and should not be used.
     * used to show tooltip on children, required by rc-tooltip
     */
    onMouseEnter?: React.MouseEventHandler;
    /**
     * @deprecated This prop is a private prop and should not be used.
     * used to show tooltip on children, required by rc-tooltip
     */
    onMouseLeave?: React.MouseEventHandler;
    /**
     * @deprecated This prop is a private prop and should not be used.
     * used to show tooltip on children, required by rc-tooltip
     */
    onFocus?: React.FocusEventHandler;
    ["aria-label"]?: string;
    ["aria-labelledby"]?: string;
    ["aria-describedby"]?: string;
}
export interface LegacyTagProps extends TagProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the TagV2 component instead.
     */
    _legacy_size?: Extends<SizeType, "small" | "x-small" | "xx-small">;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the TagV2 component instead.
     */
    _legacy_color?: "neutral" | "teal" | "blue" | "violet" | "yellow" | "pink";
}
declare const TagSelector: (props: (TagProps | LegacyTagProps | TagPropsV2) & WithDsVersionProp) => JSX.Element;
export { TagSelector as Tag };
