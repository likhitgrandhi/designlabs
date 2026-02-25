import React from "react";
import { ImageData } from "../utils";
export interface ImageUploadMenuProps {
    /**
     * Ref to track if there is an open modal (to prevent popover to close)
     */
    hasOpenModalRef?: React.MutableRefObject<boolean>;
    /**
     * Callback when the custom image is saved after cropping
     */
    onSave?: (imageData: ImageData) => void;
    /**
     * Callback when the custom image upload is cancelled
     */
    onCancel?: () => void;
    testId?: string;
}
export declare const ImageUploadMenu: (props: ImageUploadMenuProps) => JSX.Element;
