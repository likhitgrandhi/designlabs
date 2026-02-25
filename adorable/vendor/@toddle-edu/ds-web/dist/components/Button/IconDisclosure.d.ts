import React from "react";
import { PressedKeyType } from "../../Utils/commonTypes";
import { ButtonSize } from "./helpers/ButtonSize";
import { ButtonV2VariantType, IconButtonType } from "./helpers/ButtonV2CommonStyles";
import { NumericBadgeV2Props } from "../Badge/helpers/BadgeTypes";
export interface IconDisclosurePropsV2 extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    size?: ButtonSize;
    variant?: ButtonV2VariantType;
    type?: IconButtonType;
    icon?: React.ReactElement;
    isActivated?: boolean;
    testId?: string;
    shouldStopPropagation?: boolean;
    shortcut?: PressedKeyType;
    badgeProps?: NumericBadgeV2Props;
}
export declare const IconDisclosureV2: React.ForwardRefExoticComponent<IconDisclosurePropsV2 & React.RefAttributes<HTMLButtonElement>>;
