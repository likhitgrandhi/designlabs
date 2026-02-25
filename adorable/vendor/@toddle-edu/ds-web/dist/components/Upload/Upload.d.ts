import React, { CSSProperties } from "react";
import { OptionInterface } from "../../deprecated/Dropdown";
import { AspectRatioType, ModeType, UploadType } from "../../Utils/commonTypes";
export interface UploadPropsV2 {
    ratio: AspectRatioType | string;
    onUploadFromDevice: () => void;
    isPixabayEnabled?: boolean;
    onAddFromPixabay?: () => void;
    image?: string;
    icon?: React.ReactElement;
    text?: string;
    progress?: number;
    onDeleteClick?: () => void;
    dropdownOptions?: OptionInterface[];
    onOptionClick?: (option: string) => void;
    onAddImageClick?: (option: string) => void;
    isCropModalOpen?: boolean;
    modalHeader?: string;
    onCloseCropModal?: () => void;
    testId?: string;
    disabled?: boolean;
    restrictCroppingToImage?: boolean;
    enableFreeCropping?: boolean;
    allowCrop?: boolean;
    mode?: ModeType;
    type?: UploadType;
    onPlayClick?: () => void;
    lang?: string;
    dropdownOverlay?: React.ReactElement;
    showActionsOnHover?: boolean;
    customUploadButton?: React.ReactElement;
    customPixabayButton?: React.ReactElement;
    noImageText?: string;
    altText?: string;
    editButtonType?: "outlined" | "fill";
    borderType?: "dashed" | "solid";
    minHeight?: CSSProperties["minHeight"];
    variant?: "outlined" | "plain";
}
export declare function UploadV2({ ratio, onUploadFromDevice, image, icon, progress, onDeleteClick, isPixabayEnabled, onAddFromPixabay, dropdownOptions, onOptionClick, onAddImageClick, isCropModalOpen, modalHeader, onCloseCropModal, testId, disabled, restrictCroppingToImage, enableFreeCropping, allowCrop, mode, type, onPlayClick, lang, dropdownOverlay, showActionsOnHover, customUploadButton, customPixabayButton, noImageText, altText, editButtonType, minHeight, variant, borderType, ...rest }: UploadPropsV2): JSX.Element;
export declare namespace UploadV2 {
    var displayName: string;
}
