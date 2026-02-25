import React, { useMemo, useState } from "react";
import cx from "classnames";
import { UploadOutlined, ImageSquareOutlined, ReloadArrowOutlined, } from "@toddle-edu/ds-icons";
import { Button, IconButton } from "../../../deprecated/Button";
import { CropModal } from "../../../deprecated/Upload";
import { validateImageFile } from "../utils";
import { getTestId } from "../../../Utils/commonHelpers";
const GUIDE_TEXT = "Drag and drop .png or .jpeg here. We recommend a square image under 5MB.";
export const UploadImageContainer = (props) => {
    const { testId, updateImageData, onUploadError, onCropModalClose, onCropModalOpen, } = props;
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [isCropModalOpen, setIsCropModalOpen] = useState(false);
    const [croppedImage, setCroppedImage] = useState(null);
    /**
     * Memoized preview URL for the uploaded image file
     */
    const previewUrl = useMemo(() => {
        if (!uploadedFile)
            return null;
        const url = URL.createObjectURL(uploadedFile);
        return url;
    }, [uploadedFile]);
    /**
     * Function to validate the uploaded image file
     */
    const handleImageValidation = (file) => {
        var _a;
        const validationResult = validateImageFile(file);
        const isValid = validationResult.valid;
        if (isValid) {
            onCropModalOpen === null || onCropModalOpen === void 0 ? void 0 : onCropModalOpen();
            onUploadError === null || onUploadError === void 0 ? void 0 : onUploadError(null);
        }
        else {
            onUploadError === null || onUploadError === void 0 ? void 0 : onUploadError((_a = validationResult.error) !== null && _a !== void 0 ? _a : null);
            onCropModalClose === null || onCropModalClose === void 0 ? void 0 : onCropModalClose();
            updateImageData === null || updateImageData === void 0 ? void 0 : updateImageData(null);
        }
        setUploadedFile(() => {
            if (isValid)
                return file;
            return null;
        });
        setIsCropModalOpen(isValid);
        setCroppedImage((prevUrl) => {
            if (isValid)
                return prevUrl;
            return null;
        });
    };
    /**
     * Function to handle image upload button click
     */
    const handleImageUploadClick = () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = ".png, .jpeg, .jpg";
        input.onchange = (e) => {
            var _a;
            const file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
            if (file) {
                handleImageValidation(file);
            }
        };
        input.click();
    };
    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };
    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.currentTarget.contains(e.relatedTarget))
            return;
        setIsDragging(false);
    };
    const handleFileDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        handleImageValidation(file);
    };
    /**
     * Function to handle adding cropped image from the crop modal and update the crop data in parent
     */
    const handleAddCroppedImage = (croppedDataUrl) => {
        setIsCropModalOpen(false);
        setCroppedImage(croppedDataUrl);
        updateImageData === null || updateImageData === void 0 ? void 0 : updateImageData({
            url: croppedDataUrl,
            size: (uploadedFile === null || uploadedFile === void 0 ? void 0 : uploadedFile.size) || 0,
            mimeType: (uploadedFile === null || uploadedFile === void 0 ? void 0 : uploadedFile.type) || "",
            name: (uploadedFile === null || uploadedFile === void 0 ? void 0 : uploadedFile.name) || "",
        });
        onCropModalClose === null || onCropModalClose === void 0 ? void 0 : onCropModalClose();
    };
    const handleCloseCropModal = () => {
        setIsCropModalOpen(false);
        onCropModalClose === null || onCropModalClose === void 0 ? void 0 : onCropModalClose();
    };
    const emptyStateContainerClasses = cx("w-full", "aspect-square", "py-11.5 px-7.5", "rounded-2 gap-2", "flex flex-col items-center justify-center", "border-dashed border border-primary", "hover:bg-surface-primary-hover hover:border-hover", {
        "bg-surface-primary-hover border-hover pointer-events-none": isDragging,
    });
    const guideTextClasses = "text-body text-secondary text-center";
    const imageClasses = "w-full h-full block rounded-2";
    /**
     * Upload Button in the upload area
     */
    const uploadButton = (React.createElement(Button, { dsVersion: "2.0", variant: "neutral", type: "outlined", size: "medium", testId: getTestId({
            testId: testId,
            appendText: "upload",
        }), onClick: handleImageUploadClick, icon: React.createElement(UploadOutlined, null) }, "Upload image"));
    /**
     * Function to render the empty state when no image is uploaded
     */
    const renderEmptyState = () => {
        return (React.createElement("div", { className: emptyStateContainerClasses },
            React.createElement(ImageSquareOutlined, { className: "icon-secondary" }),
            React.createElement("p", { className: guideTextClasses }, GUIDE_TEXT),
            uploadButton));
    };
    const renderCroppedImageState = () => {
        return (React.createElement("div", { className: "relative" },
            React.createElement("img", { src: croppedImage !== null && croppedImage !== void 0 ? croppedImage : "", alt: uploadedFile === null || uploadedFile === void 0 ? void 0 : uploadedFile.name, className: imageClasses }),
            React.createElement(IconButton, { dsVersion: "2.0", icon: React.createElement(ReloadArrowOutlined, null), variant: "neutral", type: "outlined", className: "absolute bottom-2 right-2", "aria-label": "Reupload Image", onClick: handleImageUploadClick, testId: getTestId({
                    testId: testId,
                    appendText: "reupload",
                }) })));
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { onDragOver: (e) => e.preventDefault(), onDragEnter: handleDragEnter, onDragLeave: handleDragLeave, onDrop: handleFileDrop }, croppedImage ? renderCroppedImageState() : renderEmptyState()),
        isCropModalOpen && uploadedFile && (React.createElement(CropModal, { dsVersion: "2.0", image: previewUrl !== null && previewUrl !== void 0 ? previewUrl : undefined, ratio: "1:1", onAdd: handleAddCroppedImage, onClose: handleCloseCropModal, title: "Crop image", testId: getTestId({
                testId: testId,
                appendText: "crop-modal",
            }) }))));
};
//# sourceMappingURL=UploadImageContainer.js.map