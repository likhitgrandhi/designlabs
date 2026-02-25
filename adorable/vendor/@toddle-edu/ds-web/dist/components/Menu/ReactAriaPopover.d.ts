import React from "react";
import type { OverlayTriggerState } from "react-stately";
import { AriaPopoverProps } from "@react-aria/overlays";
interface PopoverProps extends Omit<AriaPopoverProps, "popoverRef"> {
    children: React.ReactNode;
    className?: string;
    container?: HTMLElement | null;
    state: OverlayTriggerState;
    style?: React.CSSProperties;
    menuTriggerRef?: React.RefObject<Element | null>;
    getPopupContainer?: () => HTMLElement;
}
export declare const ReactAriaPopover: React.ForwardRefExoticComponent<PopoverProps & React.RefAttributes<import("../../Utils/commonTypes").DOMRefValue<HTMLElement>>>;
export {};
