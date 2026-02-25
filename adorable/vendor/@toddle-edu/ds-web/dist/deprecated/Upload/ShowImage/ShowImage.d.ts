/// <reference types="react" />
import { OptionInterface } from "../../Dropdown";
import { ModeType, UploadType } from "Utils/commonTypes";
export interface ShowImageProps {
    ratio: "4:3" | "16:9" | "1:1" | string;
    onUploadFromDevice: () => void;
    croppedImage?: string;
    setSourceImage?: (image: string) => void;
    setCroppedImage?: (image: string) => void;
    progress?: number;
    onAddFromUnsplash?: () => void;
    onDeleteClick?: () => void;
    dropdownOptions?: OptionInterface[];
    onOptionClick?: (option: string) => void;
    isUnsplashEnabled?: boolean;
    isPixabayEnabled?: boolean;
    onAddFromPixabay?: () => void;
    testId?: string;
    disabled?: boolean;
    isCropModalOpen?: boolean;
    mode?: ModeType;
    type?: UploadType;
    setCropModal?: (value: boolean) => void;
    allowCrop?: boolean;
    onPlayClick?: () => void;
    altText?: string;
    t: (key: string) => string;
}
export declare const ShowImage: ({ ratio, onUploadFromDevice, croppedImage, setSourceImage, setCroppedImage, progress, onAddFromUnsplash, onDeleteClick, dropdownOptions, onOptionClick, isUnsplashEnabled, isPixabayEnabled, onAddFromPixabay, testId, disabled, isCropModalOpen, mode, type, setCropModal, allowCrop, onPlayClick, altText, t, }: ShowImageProps) => JSX.Element;
