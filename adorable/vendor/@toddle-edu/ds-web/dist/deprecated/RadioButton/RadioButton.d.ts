import React from "react";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { RadioButtonV2Props } from "../../components/RadioButton";
declare type RadioButtonSizes = "x-small" | "xx-small" | "xxx-small";
export interface RadioButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    defaultChecked?: boolean;
    testId?: string;
    shouldStopPropagation?: boolean;
    size?: RadioButtonSizes;
}
export interface LegacyRadioButtonProps extends RadioButtonProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the RadioButtonV2 component instead.
     */
    _legacy_size?: RadioButtonSizes;
}
declare const RadioButtonSelector: {
    (props: (RadioButtonProps | LegacyRadioButtonProps | RadioButtonV2Props) & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { RadioButtonSelector as RadioButton };
