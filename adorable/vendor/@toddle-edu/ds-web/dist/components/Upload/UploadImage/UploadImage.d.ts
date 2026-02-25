import React, { CSSProperties } from "react";
import { OptionInterface } from "../../../deprecated/Dropdown";
import { ModeType, AspectRatioType } from "../../../Utils/commonTypes";
export interface UploadImageProps {
    t: (key: string) => string;
    ratio: AspectRatioType | string;
    setCroppedImage?: (image: string) => void;
    icon?: React.ReactElement;
    text?: string;
    isPixabayEnabled?: boolean;
    onAddFromPixabay?: () => void;
    dropdownOptions?: OptionInterface[];
    onOptionClick?: (option: string) => void;
    testId?: string;
    disabled?: boolean;
    mode?: ModeType;
    dropdownOverlay?: React.ReactElement;
    customUploadButton?: React.ReactElement;
    customPixabayButton?: React.ReactElement;
    minHeight?: CSSProperties["minHeight"];
    noImageText?: string;
    variant?: "outlined" | "plain";
    borderType?: "dashed" | "solid";
}
export declare const UploadImage: ({ ratio, icon, text, isPixabayEnabled, onAddFromPixabay, dropdownOptions, onOptionClick, testId, disabled, mode, t, dropdownOverlay: customDropdownOverlay, customUploadButton, customPixabayButton, minHeight, noImageText, variant, borderType, }: UploadImageProps) => JSX.Element;
