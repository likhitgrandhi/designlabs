import { ComponentType } from "react";
import { SystemIconProps } from "@toddle-edu/ds-icons";
import { PrefixSizeType } from "../../Utils/commonTypes";
import { AvatarPropsV2 } from "../../components/Avatar";
export interface ChecklistOptionInterface {
    value: string;
    label?: string;
    isDivider?: boolean;
    prefixElement?: React.ReactElement;
    disabled?: boolean;
    disabledTooltip?: string;
    options?: Array<ChecklistOptionInterface>;
    isArchived?: boolean;
    subText?: string;
    iconSize?: PrefixSizeType;
    labelSuffix?: React.ReactElement;
}
export interface ChecklistItemWrapperProps {
    itemKey: string;
    isDisabled?: boolean;
    isInteractive?: boolean;
    onClick?: () => void;
    children: React.ReactNode;
}
/**
 * Helper types and interfaces for prefix element rendering
 */
export interface PrefixElementConfig {
    element: React.ReactElement<SystemIconProps | AvatarPropsV2, ComponentType<SystemIconProps | AvatarPropsV2>> | undefined;
    iconSize: PrefixSizeType;
    isAvatar: boolean;
    shouldApplyBackground: boolean;
}
