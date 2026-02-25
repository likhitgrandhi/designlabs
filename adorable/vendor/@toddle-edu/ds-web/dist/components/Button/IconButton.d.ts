import React from "react";
import { ButtonSize } from "./helpers/ButtonSize";
import { ButtonV2VariantType, IconButtonType } from "./helpers/ButtonV2CommonStyles";
import { PressedKeyType } from "../../Utils/commonTypes";
export interface IconButtonPropsV2 extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    size?: ButtonSize;
    variant?: ButtonV2VariantType;
    icon: React.ReactElement;
    isFullWidth?: boolean;
    isActivated?: boolean;
    testId?: string;
    shouldStopPropagation?: boolean;
    isCompact?: boolean;
    type?: IconButtonType;
    badgeProps?: {
        value?: number;
        showZero?: boolean;
        shape?: "circle" | "square";
    };
    shortcut?: PressedKeyType;
}
export declare const IconButtonV2: React.ForwardRefExoticComponent<IconButtonPropsV2 & React.RefAttributes<HTMLButtonElement>>;
