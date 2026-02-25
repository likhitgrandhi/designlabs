import React, { RefObject } from "react";
import { PopoverProps as LibPopoverProps } from "@toddle-edu/react-tiny-popover";
import { BodyPaddingArrayType } from "./utils";
declare type AllPosition = "top" | "bottom" | "left" | "right" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight" | "leftTop" | "leftBottom" | "rightTop" | "rightBottom";
declare type StepperButton = "left" | "right";
export interface PopoverProps extends Omit<LibPopoverProps, "content" | "positions"> {
    title?: string;
    subText?: string;
    body?: React.ReactNode;
    isClosable?: boolean;
    onCloseButtonClick?: () => void;
    onClickOutside?: (e: MouseEvent) => void;
    shouldCloseOnEsc?: boolean;
    placement?: AllPosition;
    currentStep?: number;
    totalSteps?: number;
    onStepperButtonClick?: (stepperButton: StepperButton) => void;
    footer?: React.ReactNode;
    headerButtons?: React.ReactNode;
    showHeaderSeparator?: boolean;
    showFooterSeparator?: boolean;
    /**
     * Array-based padding values for the popover body.
     * Supports 1-4 values similar to CSS padding property:
     * - ["16px"] or [16] (all sides)
     * - ["16px", "24px"] (top/bottom, left/right)
     * - ["16px", "24px", "32px"] (top, left/right, bottom)
     * - ["16px", "24px", "32px", "40px"] (top, right, bottom, left)
     * Use empty string, null, or undefined to skip overriding specific sides:
     * - ["16px", ""] (top/bottom only, left/right unchanged)
     * - ["", "20px"] (left/right only, top/bottom unchanged)
     */
    bodyPadding?: BodyPaddingArrayType;
    firstFocusableElementRef?: RefObject<HTMLElement>;
    shouldAutoFocus?: boolean;
    shouldStopPropagation?: boolean;
    testId?: string;
    maxHeight?: string | number;
    minWidth?: string;
}
export declare const Popover: (props: PopoverProps) => JSX.Element;
export {};
