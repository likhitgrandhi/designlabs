import React, { useState } from "react";
import { WarningTriangleFilled } from "@toddle-edu/ds-icons";
import { Button } from "../../../deprecated/Button";
import { UploadImageContainer } from "../UploadImageContainer";
import { getTestId } from "../../../Utils/commonHelpers";
export const ImageUploadMenu = (props) => {
    const { hasOpenModalRef, onSave, onCancel, testId } = props;
    const [croppedImageData, setCroppedImageData] = useState(null);
    const [error, setError] = useState(null);
    const handleCancelClick = () => {
        onCancel === null || onCancel === void 0 ? void 0 : onCancel();
    };
    /**
     * Function to handle save button click on the image picker menu
     */
    const handleSaveClick = () => {
        onSave === null || onSave === void 0 ? void 0 : onSave(croppedImageData);
    };
    const handleCroppedImageData = (imageData) => {
        setCroppedImageData(imageData);
    };
    const handleCloseCropModal = () => {
        hasOpenModalRef && (hasOpenModalRef.current = false);
    };
    const handleCropModalOpen = () => {
        hasOpenModalRef && (hasOpenModalRef.current = true);
    };
    const renderError = () => {
        if (!error)
            return null;
        return (React.createElement("div", { className: "w-full text-body flex items-start gap-1.5" },
            React.createElement(WarningTriangleFilled, { size: "xx-small", 
                // Team will replace this className prop with variant once the tokens are replaced with v2
                className: "text-semantic-error" }),
            React.createElement("div", { className: "text-semantic-error", role: "alert" }, error)));
    };
    const imagePickerContainerClass = "p-4 flex flex-col items-end gap-3.5 w-[324px]";
    const buttonContainerClass = "flex gap-2";
    return (React.createElement("div", { className: imagePickerContainerClass },
        React.createElement("div", { className: "w-full" },
            React.createElement(UploadImageContainer, { onCropModalOpen: handleCropModalOpen, onCropModalClose: handleCloseCropModal, updateImageData: handleCroppedImageData, onUploadError: (errorMessage) => setError(errorMessage), testId: getTestId({
                    testId: testId,
                    appendText: "upload-container",
                }) })),
        error && renderError(),
        React.createElement("div", { className: buttonContainerClass },
            React.createElement(Button, { dsVersion: "2.0", size: "medium", variant: "neutral", type: "outlined", testId: getTestId({
                    testId: testId,
                    appendText: "cancel",
                }), onClick: handleCancelClick }, "Cancel"),
            React.createElement(Button, { dsVersion: "2.0", size: "medium", variant: "primary", type: "fill", testId: getTestId({
                    testId: testId,
                    appendText: "save",
                }), disabled: !!error || !croppedImageData, onClick: handleSaveClick }, "Save"))));
};
//# sourceMappingURL=ImageUploadMenu.js.map