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
import React, { useState } from "react";
import { Button } from "../../Button";
import { Modal } from "../../Modal";
import { getTestId } from "../../../Utils/commonHelpers";
import ReactCropper from "react-cropper";
import { CropModalV2 } from "../../../components/Upload";
import { useTranslation, useDSContext } from "../../../Utils/DSContext";
import { parseRatio } from "../../../components/Upload/utils";
const MODAL_WIDTH = 480;
const CropModal = ({ image, onAdd, onClose, ratio = "4:3", title, testId, restrictCroppingToImage = true, enableFreeCropping = false, lang, }) => {
    // Extracting the width and height from the ratio
    const [width, height] = parseRatio(ratio);
    const aspectRatio = width / height; // Calculating the value which needs to be passed to the cropper
    const [cropper, setCropper] = useState();
    const getCropData = () => {
        var _a;
        if (typeof cropper !== "undefined") {
            return (_a = cropper.getCroppedCanvas()) === null || _a === void 0 ? void 0 : _a.toDataURL();
        }
    };
    const t = useTranslation(lang);
    return (React.createElement(Modal, { width: "fit-content", height: "fit-content", onClose: onClose, shouldCloseOnOverlayClick: false },
        React.createElement(Modal.Header, { title: title }),
        React.createElement(Modal.Body, { isScrollable: true, style: { padding: "0px" } },
            React.createElement("div", { className: "flex items-center h-120", style: {
                    width: MODAL_WIDTH,
                } },
                React.createElement(ReactCropper, { src: image, className: "h-full w-full", viewMode: restrictCroppingToImage ? 1 : 0, aspectRatio: enableFreeCropping ? NaN : aspectRatio, center: false, zoomable: false, crossOrigin: "anonymous", onInitialized: (instance) => {
                        setCropper(instance);
                    } }))),
        React.createElement(Modal.Footer, null,
            React.createElement("div", { className: "flex w-full justify-end items-center gap-3" },
                React.createElement(Button, { variant: "outlined-subtle", size: "large", onClick: (e) => {
                        onClose ? onClose() : null;
                    }, testId: getTestId({
                        testId: testId,
                        appendText: "cancel",
                    }) }, t("cancel")),
                React.createElement(Button, { variant: "progressive", size: "large", onClick: (e) => {
                        onAdd ? onAdd(getCropData()) : null;
                    }, testId: getTestId({
                        testId: testId,
                        appendText: "add",
                    }) }, t("add"))))));
};
const CropModalSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(CropModalV2, Object.assign({}, rest));
    }
    return React.createElement(CropModal, Object.assign({}, rest));
};
CropModalSelector.displayName = "CropModal";
export { CropModalSelector as CropModal };
//# sourceMappingURL=CropModal.js.map