/// <reference types="react" />
import { ImageData } from "../utils";
export interface UploadImageContainerProps {
    /**
     * Callback when the crop modal is opened
     */
    onCropModalOpen?: () => void;
    /**
     * Callback when the crop modal is closed
     */
    onCropModalClose?: () => void;
    /**
     * Callback to update the cropped image data
     */
    updateImageData?: (imageData: ImageData | null) => void;
    /**
     * Callback when there is an upload error
     */
    onUploadError?: (errorMessage: string | null) => void;
    testId?: string;
}
export declare const UploadImageContainer: (props: UploadImageContainerProps) => JSX.Element;
