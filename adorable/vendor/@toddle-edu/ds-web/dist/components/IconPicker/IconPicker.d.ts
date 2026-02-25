import React from "react";
import { Placement } from "@react-aria/overlays";
import { IconProp, PickerDataType, CustomIconData, TabType } from "./utils";
export interface IconPickerProps {
    /**
     * Text for the acronym input field
     */
    acronymText?: string;
    /**
     * Enable acronym input in the IconPicker menu
     */
    allowAcronym?: boolean;
    /**
     * Allow custom icon upload functionality (upload button at bottom of icon menu)
     */
    allowCustomIconUpload?: boolean;
    /**
     * Child element that triggers the Picker menu (e.g., a button).
     */
    children: React.ReactElement;
    /**
     * Pass a list of Custom icons to show in the Icon Picker.
     * Icons with `isLoading: true` will display skeleton loaders.
     */
    customIcons?: IconProp[];
    /**
     * Whether the Picker menu is open or closed
     */
    isOpen?: boolean;
    /**
     * Placement of the Picker popover relative to the trigger element
     * @default "bottom left"
     */
    placement?: Placement;
    /**
     * Array of visible tabs in the Picker. Can include "icon", "emoji", and/or "image".
     * @default ["icon"]
     */
    tabs?: TabType[];
    /**
     * The currently selected color (CSS variable, e.g. `var(--red-500)`)
     */
    selectedColor?: string;
    /**
     * The currently selected icon. Should be `{name: string, icon: ReactNode}` or null for no icon
     */
    selectedIcon?: IconProp | null;
    /**
     * Loading state which is visible while all custom icons are being fetched
     */
    areCustomIconsLoading?: boolean;
    /**
     * Custom loader component to show while custom icons are loading
     */
    customIconsLoader?: React.ReactNode;
    /**
     * Maximum emoji version to display in the Emoji Picker
     */
    maxEmojiVersion?: number;
    /**
     * List of emoji short names to exclude from the Emoji Picker
     */
    excludedEmojis?: string[];
    /**
     * Test ID for the component
     */
    testId?: string;
    /**
     * Function to get the popover container element
     */
    getPopoverContainer?: () => HTMLElement;
    /**
     * Callback when an icon, color, acronym, emoji, image is selected/changed.
     * Returns the type of selection along with relevant data
     */
    onChange?: (data: PickerDataType) => void;
    /**
     * Callback when save is clicked in the Upload Modal.
     * Returns both the icon name and processed SVG data.
     * The component handles file selection, validation, and processing internally.
     */
    onCustomIconSave?: (data: CustomIconData) => void;
    /**
     * Callback when the open state of the IconPicker changes
     */
    onOpenChange?: (isOpen: boolean) => void;
}
export declare const IconPicker: React.FC<IconPickerProps>;
