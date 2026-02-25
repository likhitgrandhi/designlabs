import React, { useState } from "react";
import { Button } from "../../../deprecated/Button";
import { Modal } from "../../../deprecated/Modal";
import { getTestId } from "../../../Utils/commonHelpers";
import ReactCropper from "react-cropper";
import { useTranslation } from "../../../Utils/DSContext";
import { parseRatio } from "../utils";
const MODAL_WIDTH = 480;
export const CropModalV2 = ({ image, onAdd, onClose, ratio = "4:3", title, testId, restrictCroppingToImage = true, enableFreeCropping = false, lang, crossOrigin = "anonymous", }) => {
    // Extracting the width and height from the ratio
    const [width, height] = parseRatio(ratio);
    const aspectRatio = width / height; // Calculating the value which needs to be passed to the cropper
    const [cropper, setCropper] = useState();
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const getCropData = () => {
        var _a;
        if (typeof cropper !== "undefined") {
            return (_a = cropper.getCroppedCanvas()) === null || _a === void 0 ? void 0 : _a.toDataURL();
        }
    };
    const t = useTranslation(lang);
    return (React.createElement(Modal, { width: "fit-content", height: "fit-content", onClose: onClose, shouldCloseOnOverlayClick: false, dsVersion: "2.0" },
        React.createElement(Modal.Header, { title: title }),
        React.createElement(Modal.Body, { isScrollable: true, style: { padding: "0px", position: "relative" } },
            React.createElement("div", { className: "flex items-center h-120", style: {
                    width: MODAL_WIDTH,
                } },
                !isImageLoaded && React.createElement(Loader, null),
                React.createElement(ReactCropper, { src: image, className: "h-full w-full", viewMode: restrictCroppingToImage ? 1 : 0, aspectRatio: enableFreeCropping ? NaN : aspectRatio, center: false, zoomable: false, crossOrigin: crossOrigin, onInitialized: (instance) => {
                        setCropper(instance);
                    }, ready: () => setIsImageLoaded(true) }))),
        React.createElement(Modal.Footer, null,
            React.createElement("div", { className: "flex w-full justify-end items-center gap-3" },
                React.createElement(Button, { dsVersion: "2.0", variant: "neutral", type: "outlined", size: "medium", onClick: () => {
                        typeof onClose === "function" && onClose();
                    }, testId: getTestId({
                        testId: testId,
                        appendText: "cancel",
                    }) }, t("cancel")),
                React.createElement(Button, { dsVersion: "2.0", variant: "primary", type: "fill", size: "medium", onClick: () => {
                        typeof onAdd === "function" && onAdd(getCropData());
                    }, testId: getTestId({
                        testId: testId,
                        appendText: "add",
                    }) }, t("add"))))));
};
const LoadingSVG = (React.createElement("svg", { width: "28px", height: "28px", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 100 100", preserveAspectRatio: "xMidYMid", className: "lds-google" },
    React.createElement("g", { transform: "translate(50 50)" },
        React.createElement("g", { transform: "rotate(90)" },
            React.createElement("animateTransform", { attributeName: "transform", type: "rotate", calcMode: "discrete", values: "0;90;180;270;360", keyTimes: "0;0.25;0.5;0.75;1", repeatCount: "indefinite", dur: "1.5s" }),
            React.createElement("path", { fill: "#189eae", d: "M-48 0A48 48 0 1 0 48 0" },
                React.createElement("animate", { attributeName: "fill", calcMode: "discrete", values: "#189eae;#f75961;#189eae;#f75961;#189eae", keyTimes: "0;0.24;0.49;0.74;0.99", repeatCount: "indefinite", dur: "1.5s" })),
            React.createElement("path", { fill: "#f75961", d: "M-48 0A48 48 0 0 1 48 0" },
                React.createElement("animate", { attributeName: "fill", calcMode: "discrete", values: "#f75961;#189eae;#f75961;#189eae;#f75961", keyTimes: "0;0.25;0.5;0.75;1", repeatCount: "indefinite", dur: "1.5s" })),
            React.createElement("path", { stroke: "rgb(17, 111, 122)", strokeWidth: "2", d: "M-47 0L47 0" },
                React.createElement("animate", { attributeName: "stroke", values: "#189eae;rgb(17, 111, 122);rgb(173, 62, 68);#f75961;rgb(173, 62, 68);rgb(17, 111, 122);#189eae;rgb(17, 111, 122);rgb(173, 62, 68);#f75961;rgb(173, 62, 68);rgb(17, 111, 122);#189eae", keyTimes: "0;0.124;0.125;0.25;0.374;0.375;0.5;0.624;0.625;0.75;0.874;0.875;1", repeatCount: "indefinite", dur: "1.5s" })),
            React.createElement("g", { transform: "scale(1 -0.556669)" },
                React.createElement("path", { fill: "rgb(17, 111, 122)", d: "M-48 0A48 48 0 0 1 48 0Z" },
                    React.createElement("animate", { attributeName: "fill", values: "#189eae;rgb(17, 111, 122);rgb(173, 62, 68);#f75961;rgb(173, 62, 68);rgb(17, 111, 122);#189eae;rgb(17, 111, 122);rgb(173, 62, 68);#f75961;rgb(173, 62, 68);rgb(17, 111, 122);#189eae", keyTimes: "0;0.124;0.125;0.25;0.374;0.375;0.5;0.624;0.625;0.75;0.874;0.875;1", repeatCount: "indefinite", dur: "1.5s" })),
                React.createElement("animateTransform", { attributeName: "transform", type: "scale", values: "1 1;1 0;1 -1;1 1", keyTimes: "0;0.5;0.999;1", repeatCount: "indefinite", dur: "0.375s" }))))));
export const Loader = () => {
    return (React.createElement("div", { className: "w-full flex justify-center items-center absolute", style: {
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
        } }, LoadingSVG));
};
//# sourceMappingURL=CropModal.js.map