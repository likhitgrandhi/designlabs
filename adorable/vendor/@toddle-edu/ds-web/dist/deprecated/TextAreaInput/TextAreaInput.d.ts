import React from "react";
import { TextAreaInputV2Props } from "../../components/TextAreaInput";
import { WithDsVersionProp } from "../../Utils/commonTypes";
export declare type TextAreaInputProps = TextAreaInputV2Props & {
    labelStyles: React.CSSProperties;
};
export interface LegacyTextAreaInputProps extends TextAreaInputProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the TextAreaInputV2 component instead.
     */
    _legacy_labelStyles?: React.CSSProperties;
}
declare const TextAreaSelector: React.ForwardRefExoticComponent<((TextAreaInputV2Props | TextAreaInputProps | LegacyTextAreaInputProps) & WithDsVersionProp) & React.RefAttributes<HTMLTextAreaElement>>;
export { TextAreaSelector as TextAreaInput };
