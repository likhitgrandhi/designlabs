var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import React, { useState } from "react";
import cx from "classnames";
import { UploadOutlined, WarningTriangleFilled } from "@toddle-edu/ds-icons";
import { Modal } from "../../../deprecated/Modal";
import { Button } from "../../../deprecated/Button";
import { TextInput } from "../../../deprecated/TextInput";
import { ToddleLoader } from "../../ToddleLoader";
import { getTestId } from "../../../Utils/commonHelpers";
import { validateAndProcessSVG, DEFAULT_ICON_COLOR } from "../utils";
export const UploadIconModal = ({ icons = [], onClose, onSave, testId, }) => {
    const [uploadedFile, setUploadedFile] = useState(null);
    const [iconName, setIconName] = useState("");
    const [error, setError] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [nameError, setNameError] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [processedSvg, setProcessedSvg] = useState(null);
    const handleSave = () => {
        const trimmedName = iconName.trim();
        const error = (() => {
            if (trimmedName.length === 0)
                return "Please enter an icon name";
            const isDuplicate = icons.some((icon) => icon.name.toLowerCase() === trimmedName.toLowerCase());
            return isDuplicate ? "An icon with this name already exists" : "";
        })();
        setNameError(error);
        if (processedSvg && iconName.trim() && !error) {
            onSave === null || onSave === void 0 ? void 0 : onSave({ iconName: iconName.trim(), processedSvg });
            handleClose();
        }
    };
    const handleClose = () => {
        // Reset state with functional updates
        setUploadedFile(null);
        setIconName("");
        setError(null);
        setNameError("");
        setProcessedSvg(null);
        onClose();
    };
    const handleUploadClick = () => {
        if (isProcessing)
            return;
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".svg";
        input.onchange = (e) => __awaiter(void 0, void 0, void 0, function* () {
            var _a;
            const file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
            if (!file)
                return;
            setIsProcessing(true);
            const processedFile = yield validateAndProcessSVG(file);
            setIsProcessing(false);
            setError(() => {
                return processedFile.valid
                    ? null
                    : processedFile.error || "Invalid SVG file";
            });
            setProcessedSvg(() => {
                return processedFile.valid ? processedFile.processedSvg || null : null;
            });
            setUploadedFile(processedFile.valid ? file : null);
        });
        input.click();
    };
    const handleIconNameChange = (e) => {
        const newName = e.target.value;
        setIconName(newName);
        // Clear error when user starts typing
        setNameError("");
    };
    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const relatedTarget = e.relatedTarget;
        const currentTarget = e.currentTarget;
        const draggedOutside = !currentTarget.contains(relatedTarget);
        // only set isDragging to false if we're leaving the drop zone entirely
        setIsDragging((prev) => (draggedOutside ? false : prev));
    };
    const handleDrop = (e) => __awaiter(void 0, void 0, void 0, function* () {
        e.preventDefault();
        setIsDragging(false);
        if (isProcessing)
            return;
        const files = e.dataTransfer.files;
        if (files.length === 0) {
            return;
        }
        const file = files[0];
        setIsProcessing(true);
        const processedFile = yield validateAndProcessSVG(file);
        setIsProcessing(false);
        setError(processedFile.valid ? null : processedFile.error || "Invalid SVG file");
        setProcessedSvg(processedFile.valid ? processedFile.processedSvg || null : null);
        setUploadedFile(processedFile.valid ? file : null);
    });
    const isSaveDisabled = !uploadedFile ||
        (error !== null && error.length > 0) ||
        iconName.trim().length === 0 ||
        isProcessing;
    const uploadContainerClass = cx("h-[100px] w-[100px] border-1 border-dashed rounded-2 flex flex-col items-center justify-center text-center relative", {
        "hover:bg-surface-primary-hover": !isProcessing,
        "border-brand": error,
        "border-secondary hover:border-hover": !error,
        "bg-surface-primary-active": isDragging && !isProcessing,
        "cursor-pointer": !isProcessing,
        "cursor-wait": isProcessing,
    });
    return (React.createElement(Modal, { dsVersion: "2.0", onClose: handleClose, testId: testId, height: "fit-content", width: "480px" },
        React.createElement(Modal.Header, { isClosable: true, title: "Add custom assets", subtitle: "These can be used by anyone in your Workspace" }),
        React.createElement(Modal.Body, { isScrollable: true },
            React.createElement("div", { className: "flex flex-col gap-3.5" },
                React.createElement("div", { className: "flex gap-2 flex-col" },
                    React.createElement("div", { className: "flex gap-3.5 items-center" },
                        React.createElement("div", { role: "button", tabIndex: 0, className: uploadContainerClass, onClick: handleUploadClick, onKeyDown: (e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    handleUploadClick();
                                }
                            }, onDragEnter: handleDragEnter, onDragLeave: handleDragLeave, 
                            // prevent browser from opening the file
                            onDragOver: (e) => e.preventDefault(), onDrop: handleDrop, "aria-label": "Upload icon", "data-test-id": getTestId({ testId, appendText: "upload-area" }) },
                            isProcessing && (React.createElement("div", { className: "flex items-center justify-center" },
                                React.createElement(ToddleLoader, null))),
                            !isProcessing && processedSvg && (React.createElement("div", { className: "w-16 h-16 flex items-center justify-center", style: { color: DEFAULT_ICON_COLOR }, dangerouslySetInnerHTML: {
                                    __html: processedSvg.replace('class="w-5 h-5"', 'class="w-full h-full"'),
                                } })),
                            !isProcessing && !processedSvg && (React.createElement(UploadOutlined, { size: "x-small", className: "text-primary" }))),
                        React.createElement("div", { className: "text-body mt-2 mb-3.5" },
                            uploadedFile && (React.createElement("div", { className: "flex flex-col gap-0.5" },
                                React.createElement("div", { className: "text-label text-primary" }, uploadedFile.name),
                                React.createElement("div", { className: "text-body-s text-secondary" },
                                    (uploadedFile.size / 1024).toFixed(2),
                                    " KB"))),
                            !uploadedFile && (React.createElement("div", { className: "flex flex-col gap-0.5" },
                                React.createElement("div", { className: "text-label text-primary" }, "Select visual to upload"),
                                React.createElement("div", { className: "text-body text-secondary" },
                                    React.createElement("div", null, "\u2022 Single color .svg file up to 1 MB"),
                                    React.createElement("div", null, "\u2022 Square transparent background")))))),
                    error && (React.createElement("div", { className: "flex items-center gap-1.5" },
                        React.createElement(WarningTriangleFilled, { size: "xx-small", className: "text-semantic-error" }),
                        React.createElement("div", { className: "text-semantic-error" }, error)))),
                React.createElement("div", null,
                    React.createElement(TextInput, { label: "Icon name", dsVersion: "2.0", value: iconName, onChange: handleIconNameChange, placeholder: "Eg: Cat, Basket, etc.", testId: getTestId({ testId, appendText: "icon-name" }), error: nameError }),
                    nameError && (React.createElement("div", { className: "text-semantic-error text-body-s mt-2" }, nameError))))),
        React.createElement(Modal.Footer, null,
            React.createElement("div", { className: "flex justify-end gap-2" },
                React.createElement(Button, { dsVersion: "2.0", variant: "neutral", type: "outlined", size: "medium", onClick: handleClose, testId: getTestId({ testId, appendText: "cancel" }) }, "Cancel"),
                React.createElement(Button, { dsVersion: "2.0", variant: "primary", type: "fill", size: "medium", onClick: handleSave, disabled: isSaveDisabled, testId: getTestId({ testId, appendText: "save" }) }, "Save")))));
};
//# sourceMappingURL=UploadIconModal.js.map