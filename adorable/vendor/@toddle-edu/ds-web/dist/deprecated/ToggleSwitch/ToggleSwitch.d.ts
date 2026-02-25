import React from "react";
import { ToggleSwitchPropsV2 } from "../../components/ToggleSwitch";
import { WithDsVersionProp } from "../../Utils/commonTypes";
export interface ToggleSwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    testId?: string;
    size?: "x-small" | "xx-small";
}
export interface LegacyTextInputProps extends ToggleSwitchProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the TextInputV2 component instead.
     */
    _legacy_size?: "x-small" | "xx-small";
}
declare const ToggleSwitcherSelector: (props: (ToggleSwitchProps | LegacyTextInputProps | ToggleSwitchPropsV2) & WithDsVersionProp) => JSX.Element;
export { ToggleSwitcherSelector as ToggleSwitch };
