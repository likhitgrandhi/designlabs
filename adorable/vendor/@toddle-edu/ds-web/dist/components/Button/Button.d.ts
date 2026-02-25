import React from "react";
import { PressedKeyType } from "../../Utils/commonTypes";
import { ButtonSize } from "./helpers/ButtonSize";
import { ButtonType, ButtonV2VariantType } from "./helpers/ButtonV2CommonStyles";
export interface ButtonPropsV2 extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    size?: ButtonSize;
    variant?: ButtonV2VariantType | "toddle-buddy";
    type?: ButtonType;
    icon?: React.ReactElement;
    isFullWidth?: boolean;
    isActivated?: boolean;
    rightIcon?: React.ReactElement;
    testId?: string;
    shouldStopPropagation?: boolean;
    shortcut?: PressedKeyType;
    showShortcutBadge?: boolean;
}
export declare const ButtonV2: React.ForwardRefExoticComponent<ButtonPropsV2 & React.RefAttributes<HTMLButtonElement>>;
