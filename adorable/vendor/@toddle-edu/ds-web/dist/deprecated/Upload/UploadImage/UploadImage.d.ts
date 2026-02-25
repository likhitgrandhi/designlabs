import React from "react";
import { OptionInterface } from "../../Dropdown";
import { ModeType } from "Utils/commonTypes";
export interface UploadImageProps {
    t: (key: string) => string;
    ratio: "4:3" | "16:9" | "1:1" | string;
    setCroppedImage?: (image: string) => void;
    icon?: React.ReactElement;
    text?: string;
    isUnsplashEnabled?: boolean;
    onAddFromUnsplash?: () => void;
    isPixabayEnabled?: boolean;
    onAddFromPixabay?: () => void;
    dropdownOptions?: OptionInterface[];
    onOptionClick?: (option: string) => void;
    testId?: string;
    disabled?: boolean;
    mode?: ModeType;
    dropdownOverlay?: React.ReactElement;
}
export declare const UploadImage: ({ ratio, icon, text, isUnsplashEnabled, onAddFromUnsplash, isPixabayEnabled, onAddFromPixabay, dropdownOptions, onOptionClick, testId, disabled, mode, t, dropdownOverlay: customDropdownOverlay, }: UploadImageProps) => JSX.Element;
