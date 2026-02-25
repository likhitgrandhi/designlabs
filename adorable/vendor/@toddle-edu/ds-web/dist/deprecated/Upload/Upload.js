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
import { noop, getTestId, splitLegacyProps } from "../../Utils/commonHelpers";
import { ShowImage } from "./ShowImage/";
import { UploadImage } from "./UploadImage";
import { CropModal } from "./CropModal";
import { UploadV2 } from "../../components/Upload";
import { useTranslation, useDSContext } from "../../Utils/DSContext";
function Upload(_a) {
    var { ratio = "4:3", onUploadFromDevice, onAddFromUnsplash = noop, image, icon = React.createElement(ImageSquareOutlined, null), progress = 0, isUnsplashEnabled, onDeleteClick = noop, isPixabayEnabled, onAddFromPixabay = noop, dropdownOptions, onOptionClick, onAddImageClick, isCropModalOpen = false, modalHeader, onCloseCropModal, testId, disabled = false, restrictCroppingToImage, enableFreeCropping, allowCrop = false, mode = "edit", type = "image", onPlayClick = noop, lang, dropdownOverlay, altText } = _a, rest = __rest(_a, ["ratio", "onUploadFromDevice", "onAddFromUnsplash", "image", "icon", "progress", "isUnsplashEnabled", "onDeleteClick", "isPixabayEnabled", "onAddFromPixabay", "dropdownOptions", "onOptionClick", "onAddImageClick", "isCropModalOpen", "modalHeader", "onCloseCropModal", "testId", "disabled", "restrictCroppingToImage", "enableFreeCropping", "allowCrop", "mode", "type", "onPlayClick", "lang", "dropdownOverlay", "altText"]);
    const t = useTranslation(lang);
    const { text = t("add_your_image") } = rest;
    isUnsplashEnabled = isUnsplashEnabled !== null && isUnsplashEnabled !== void 0 ? isUnsplashEnabled : ratio !== "1:1";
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
    return (React.createElement("div", { "data-ds-version": "1.0", "data-test-id": dataTestId, className: uploadClass },
        ((!croppedImage && isCropModalOpen) || !sourceImage) && (React.createElement(UploadImage, { t: t, ratio: ratio, setCroppedImage: setCroppedImage, icon: icon, text: text, isUnsplashEnabled: isUnsplashEnabled, isPixabayEnabled: isPixabayEnabled, onAddFromUnsplash: onAddFromUnsplash, onAddFromPixabay: onAddFromPixabay, dropdownOptions: dropdownOptions, onOptionClick: onOptionClick, testId: dataTestId, disabled: disabled, mode: mode, dropdownOverlay: dropdownOverlay })),
        (croppedImage || (sourceImage && !isCropModalOpen)) && (React.createElement(ShowImage, { ratio: ratio, onUploadFromDevice: onUploadFromDevice, croppedImage: croppedImage, setSourceImage: setSourceImage, setCroppedImage: setCroppedImage, progress: progress, onAddFromUnsplash: onAddFromUnsplash, onDeleteClick: onDeleteClick, dropdownOptions: dropdownOptions, onOptionClick: onOptionClick, isUnsplashEnabled: isUnsplashEnabled, isPixabayEnabled: isPixabayEnabled, onAddFromPixabay: onAddFromPixabay, testId: dataTestId, disabled: disabled, isCropModalOpen: isCropModalOpen, allowCrop: allowCrop, setCropModal: setCropModal, mode: mode, type: type, onPlayClick: onPlayClick, altText: altText, t: t })),
        enableCropModal && (React.createElement(CropModal, { image: sourceImage, onAdd: onAdd, onClose: onClose, ratio: ratio, enableCropModal: enableCropModal, title: modalHeader, testId: testId, restrictCroppingToImage: restrictCroppingToImage, enableFreeCropping: enableFreeCropping, lang: lang }))));
}
const UploadSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(UploadV2, Object.assign({}, propsWithoutLegacy));
    }
    return React.createElement(Upload, Object.assign({}, propsWithoutLegacy, legacyProps));
};
UploadSelector.displayName = "Upload";
export { UploadSelector as Upload };
//# sourceMappingURL=Upload.js.map