import React from "react";
import { PickerDataType, IconProp } from "../utils";
import { CustomIconData } from "../utils/types";
export interface IconPickerMenuProps {
    acronymText?: string;
    allowAcronym?: boolean;
    /**
     * Allow custom icon upload functionality (show upload button at bottom)
     */
    allowCustomIconUpload?: boolean;
    /**
     * Custom icons to display in the Custom Icons section.
     * Icons with `isLoading: true` will display skeleton loaders.
     */
    customIcons?: IconProp[];
    /**
     * Loading state which is visible while all custom icons are being fetched
     */
    areCustomIconsLoading?: boolean;
    /**
     * Custom loader component to show while custom icons are loading
     */
    customIconsLoader?: React.ReactNode;
    /**
     * Ref from parent component to track if any children has open modals
     * prevents the closing of parent overlays when a child modal is open
     */
    hasOpenModalRef?: React.MutableRefObject<boolean>;
    selectedColor?: string;
    selectedIcon?: IconProp | null;
    testId?: string;
    onChange?: (data: PickerDataType) => void;
    onCustomIconSave?: (data: CustomIconData) => void;
}
export declare const IconPickerMenu: (props: IconPickerMenuProps) => JSX.Element;
