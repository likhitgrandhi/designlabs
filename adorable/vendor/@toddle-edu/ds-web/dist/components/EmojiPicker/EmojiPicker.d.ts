import React, { ComponentType, FunctionComponent, ReactElement } from "react";
import { Placement } from "@react-aria/overlays";
import { ButtonPropsV2 } from "../Button";
import { EmojiData } from "./Utils";
export declare type ChildrenType = ReactElement<FunctionComponent | ButtonPropsV2, ComponentType<FunctionComponent | ButtonPropsV2>>;
export interface EmojiPickerProps {
    /**
     * The trigger element (usually a button) that opens the emoji picker.
     */
    children: ChildrenType;
    /**
     * Maximum emoji version to support for browser compatibility.
     * Default: 13.1
     */
    maxEmojiVersion?: number;
    /**
     * Controls whether the menu is open (controlled).
     */
    isOpen?: boolean;
    /**
     * Placement of the popover relative to the trigger.
     * Default: "bottom right"
     */
    placement?: Placement;
    /**
     * Whether the trigger button is disabled.
     */
    disabled?: boolean;
    /**
     * Test ID for testing purposes.
     */
    testId?: string;
    /**
     * Excluded emojis that should not be shown in the picker.
     */
    excludedEmojis?: string[];
    /**
     * Callback when an emoji is selected.
     */
    onEmojiSelect?: (data: EmojiData) => void;
    /**
     * Callback when the open state changes.
     */
    onOpenChange?: (isOpen: boolean) => void;
    /**
     * Optional function to specify the container for the popover.
     */
    getPopupContainer?: () => HTMLElement;
}
export declare const EmojiPicker: React.FC<EmojiPickerProps>;
