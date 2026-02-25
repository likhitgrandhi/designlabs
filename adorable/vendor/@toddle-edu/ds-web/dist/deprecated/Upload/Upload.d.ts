import React from "react";
import { OptionInterface } from "../Dropdown";
import { ModeType, UploadType } from "Utils/commonTypes";
import { UploadPropsV2 } from "../../components/Upload";
import { WithDsVersionProp } from "../../Utils/commonTypes";
export interface UploadProps {
    ratio: "4:3" | "16:9" | "1:1" | string;
    isUnsplashEnabled?: boolean;
    onAddFromUnsplash?: () => void;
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
    altText?: string;
}
export interface LegacyUploadProps extends UploadProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the UploadV2 component instead.
     */
    _legacy_isUnsplashEnabled?: boolean;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the UploadV2 component instead.
     */
    _legacy_onAddFromUnsplash?: () => void;
}
declare const UploadSelector: {
    (props: (UploadProps | LegacyUploadProps | UploadPropsV2) & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { UploadSelector as Upload };
