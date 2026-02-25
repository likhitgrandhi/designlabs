import React, { CSSProperties } from "react";
import { TextInputPropsV2 } from "../../../components/TextInput";
import { WithDsVersionProp } from "../../../Utils/commonTypes";
export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    size?: "large" | "medium" | "x-large";
    inputSize?: number;
    label?: string;
    labelSuffix?: React.ReactElement;
    type?: "text" | "password";
    leadingIcon?: React.ReactElement;
    trailingIcon?: React.ReactElement;
    disabled?: boolean;
    error?: string;
    onTrailingIconClick?: (event: React.MouseEvent | React.KeyboardEvent) => void;
    onLeadingIconClick?: React.MouseEventHandler;
    subText?: string;
    testId?: string;
    style?: CSSProperties;
    trailingIconAriaLabel?: string;
}
export interface LegacyTextInputProps extends TextInputProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the TextInputV2 component instead.
     */
    _legacy_size?: "large" | "medium" | "x-large";
}
declare const TextInputSelector: React.ForwardRefExoticComponent<((TextInputPropsV2 | TextInputProps | LegacyTextInputProps) & WithDsVersionProp) & React.RefAttributes<HTMLInputElement>>;
export { TextInputSelector as TextInput };
