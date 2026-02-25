var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React, { useState, useEffect } from "react";
import { ImageSquareOutlined } from "@toddle-edu/ds-icons";
import cx from "classnames";
import { noop, getTestId } from "../../Utils/commonHelpers";
import { ShowImage } from "./ShowImage";
import { UploadImage } from "./UploadImage";
import { CropModalV2 } from "./CropModal";
import { useTranslation } from "../../Utils/DSContext";
export function UploadV2(_a) {
    var { ratio = "4:3", onUploadFromDevice, image, icon = React.createElement(ImageSquareOutlined, null), progress = 0, onDeleteClick = noop, isPixabayEnabled, onAddFromPixabay = noop, dropdownOptions, onOptionClick, onAddImageClick, isCropModalOpen = false, modalHeader, onCloseCropModal, testId, disabled = false, restrictCroppingToImage, enableFreeCropping, allowCrop = false, mode = "edit", type = "image", onPlayClick = noop, lang, dropdownOverlay, showActionsOnHover, customUploadButton, customPixabayButton, noImageText, altText, editButtonType = "fill", minHeight, variant = "outlined", borderType = "dashed" } = _a, rest = __rest(_a, ["ratio", "onUploadFromDevice", "image", "icon", "progress", "onDeleteClick", "isPixabayEnabled", "onAddFromPixabay", "dropdownOptions", "onOptionClick", "onAddImageClick", "isCropModalOpen", "modalHeader", "onCloseCropModal", "testId", "disabled", "restrictCroppingToImage", "enableFreeCropping", "allowCrop", "mode", "type", "onPlayClick", "lang", "dropdownOverlay", "showActionsOnHover", "customUploadButton", "customPixabayButton", "noImageText", "altText", "editButtonType", "minHeight", "variant", "borderType"]);
    const t = useTranslation(lang);
    const { text = t("add_your_image") } = rest;
    isCropModalOpen = type === "video" ? false : isCropModalOpen;
    const [sourceImage, setSourceImage] = useState(image);
    const [croppedImage, setCroppedImage] = useState(isCropModalOpen ? "" : sourceImage);
    useEffect(() => {
        setSourceImage(image);
    }, [image]);
    const dataTestId = getTestId({ testId: testId, appendText: "upload" });
    const uploadClass = cx("w-full", disabled ? "cursor-not-allowed" : "");
    // enableCropModal is true in case sourceImage is present and isCropModalOpen is true
    const [enableCropModal, setCropModal] = useState(sourceImage && isCropModalOpen ? true : false);
    // open cropModal whenever sourceImage is updated and isCropModalOpen is true.
    // sourceImage is updated when user passes new image value. It is set to "" when user clicks on delete button
    useEffect(() => {
        setCroppedImage(isCropModalOpen ? "" : sourceImage);
        sourceImage ? setCropModal(isCropModalOpen) : setCropModal(false);
    }, [sourceImage, isCropModalOpen]);
    const onAdd = (image) => {
        setCropModal(false);
        setCroppedImage(image);
        onAddImageClick && onAddImageClick(image);
    };
    const onClose = () => {
        setCropModal(false);
        onCloseCropModal && onCloseCropModal();
    };
    return (React.createElement("div", { "data-ds-version": "2.0", "data-test-id": dataTestId, className: uploadClass },
        ((!croppedImage && isCropModalOpen) || !sourceImage) && (React.createElement(UploadImage, { t: t, ratio: ratio, setCroppedImage: setCroppedImage, icon: icon, text: text, isPixabayEnabled: isPixabayEnabled, onAddFromPixabay: onAddFromPixabay, dropdownOptions: dropdownOptions, onOptionClick: onOptionClick, testId: dataTestId, disabled: disabled, mode: mode, dropdownOverlay: dropdownOverlay, customUploadButton: customUploadButton, customPixabayButton: customPixabayButton, minHeight: minHeight, noImageText: noImageText, variant: variant, borderType: borderType })),
        (croppedImage || (sourceImage && !isCropModalOpen)) && (React.createElement(ShowImage, { ratio: ratio, onUploadFromDevice: onUploadFromDevice, croppedImage: croppedImage, setSourceImage: setSourceImage, setCroppedImage: setCroppedImage, progress: progress, onDeleteClick: onDeleteClick, dropdownOptions: dropdownOptions, onOptionClick: onOptionClick, isPixabayEnabled: isPixabayEnabled, onAddFromPixabay: onAddFromPixabay, testId: dataTestId, disabled: disabled, isCropModalOpen: isCropModalOpen, allowCrop: allowCrop, setCropModal: setCropModal, minHeight: minHeight, mode: mode, type: type, onPlayClick: onPlayClick, showActionsOnHover: showActionsOnHover, altText: altText, editButtonType: editButtonType, t: t, variant: variant, borderType: borderType })),
        enableCropModal && (React.createElement(CropModalV2, { image: sourceImage, onAdd: onAdd, onClose: onClose, ratio: ratio, title: modalHeader, testId: testId, restrictCroppingToImage: restrictCroppingToImage, enableFreeCropping: enableFreeCropping, lang: lang }))));
}
UploadV2.displayName = "Upload";
//# sourceMappingURL=Upload.js.map