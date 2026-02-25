import React, { useEffect, useState } from "react";
import cx from "classnames";
import { UploadOutlined, DeleteOutlined, SearchOutlined, CropOutlined, PencilOutlined, PlayFilled, } from "@toddle-edu/ds-icons";
import { getTestId, noop } from "../../../Utils/commonHelpers";
import { Dropdown, DropdownMenu, } from "../../../deprecated/Dropdown";
import { ProgressIndicator } from "../../ProgressIndicator";
import { IconButton } from "../../../deprecated/Button";
import { parseRatio } from "../utils";
export const ShowImage = ({ ratio, onUploadFromDevice, croppedImage, setSourceImage = noop, setCroppedImage = noop, progress, onDeleteClick = noop, dropdownOptions, onOptionClick, isPixabayEnabled, onAddFromPixabay = noop, testId, disabled, minHeight, mode = "edit", type = "image", setCropModal = noop, allowCrop = false, onPlayClick = noop, showActionsOnHover = false, editButtonType = "fill", variant = "outlined", borderType = "dashed", altText = type === "video"
    ? "User uploaded video preview"
    : "User uploaded image preview", t, }) => {
    const [actionsVisibility, setActionsVisibility] = useState(false);
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const parsedRatio = parseRatio(ratio).join("/");
    const containerStyle = {
        minWidth: ratio == "1:1" ? 160 : 256,
        aspectRatio: parsedRatio,
        minHeight,
    };
    const outlinedVariantClasses = cx("rounded-2 outline-1 outline-[var(--border-primary)] hover:outline-[var(--border-hover)] outline-offset-[-1px]", borderType === "dashed" ? "outline-dashed" : "outline");
    const plainVariantClasses = cx({
        "image-container-plain": variant === "plain",
    });
    const editModeClasses = cx(variant === "outlined" && outlinedVariantClasses);
    const imageContainerClasses = cx("w-full bg-cover bg-no-repeat bg-center group img-container relative", mode === "edit" && editModeClasses);
    const cropOptionWithBottomSeparator = [
        {
            key: "CROP",
            label: t("crop_image"),
            icon: React.createElement(CropOutlined, { size: "xx-small" }),
        },
        {
            key: "DELETE_DIVIDER",
            isDivider: true,
        },
    ];
    const deleteOption = {
        key: "DELETE",
        label: t("delete_image"),
        icon: React.createElement(DeleteOutlined, { size: "xx-small" }),
        isDestructive: true,
    };
    progress = progress !== null && progress !== void 0 ? progress : 0;
    const onOptionClickDefault = (key) => {
        if (key === "DEVICE")
            onUploadFromDevice();
        if (key === "PIXABAY" && isPixabayEnabled && onAddFromPixabay)
            onAddFromPixabay();
    };
    const optionClick = dropdownOptions ? onOptionClick : onOptionClickDefault;
    const onCropImageClick = () => {
        setCropModal ? setCropModal(true) : "";
    };
    const fixedOptions = allowCrop
        ? [...cropOptionWithBottomSeparator, deleteOption]
        : [deleteOption];
    const defaultDropdown = [
        {
            key: "DEVICE",
            label: !isPixabayEnabled ? t("upload_new") : t("device"),
            icon: React.createElement(UploadOutlined, { size: "xx-small" }),
        },
        ...(isPixabayEnabled
            ? [
                {
                    key: "PIXABAY",
                    label: t("search_image"),
                    icon: React.createElement(SearchOutlined, { size: "xx-small" }),
                },
            ]
            : []),
    ];
    // In case only one option is passed(via developer or default), show normally, else show in a group
    let editDropdownOptions = (dropdownOptions === null || dropdownOptions === void 0 ? void 0 : dropdownOptions.length)
        ? dropdownOptions
        : defaultDropdown;
    editDropdownOptions =
        editDropdownOptions.length == 1
            ? editDropdownOptions
            : [
                {
                    key: "UPLOAD GROUP",
                    isItemGroup: true,
                    label: t("upload_new_from"),
                    options: editDropdownOptions,
                },
            ];
    /**
     * Merge options/defaultOptions with fixed options
     */
    editDropdownOptions = [...editDropdownOptions, ...fixedOptions];
    const dropdownOverlay = (editDropdownOptions === null || editDropdownOptions === void 0 ? void 0 : editDropdownOptions.length) && optionClick && (React.createElement(DropdownMenu, { dsVersion: "2.0", options: editDropdownOptions, onClick: ({ key }) => {
            if (key === "DELETE") {
                onDeleteImageClick();
            }
            else if (key === "CROP") {
                onCropImageClick();
            }
            setIsDropDownOpen(false);
            optionClick(key);
        } }));
    const imageStyle = {
        aspectRatio: parsedRatio,
    };
    const overlayStyles = {
        aspectRatio: parsedRatio,
        minHeight,
    };
    const isEditModeEnabled = mode === "edit" && !disabled;
    const overlayClass = cx("w-full flex justify-center items-center p-2 absolute top-0", isEditModeEnabled && plainVariantClasses, {
        "overlay:bg-interactive-neutral-hover/20 visible": isEditModeEnabled && variant === "outlined",
        "rounded-2": variant === "outlined",
    });
    const optionButtonClass = cx("absolute bottom-2 right-2", showActionsOnHover && !actionsVisibility
        ? "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
        : "inline-flex");
    const progressIndicatorStyles = {
        aspectRatio: parsedRatio,
        minHeight,
    };
    const progressIndicatorClass = cx("flex justify-start p-3 rounded-2 bg-interactive-neutral/40 w-full absolute top-0");
    const playButtonClass = "bg-interactive-neutral/70 rounded-full h-16 w-16 flex items-center justify-center cursor-pointer keyboard-focus-ring";
    const imageClasses = cx("w-full h-full object-cover block", {
        "rounded-2": variant === "outlined",
    });
    const onDeleteImageClick = () => {
        setSourceImage("");
        setCroppedImage("");
        onDeleteClick();
    };
    useEffect(() => {
        if (isDropDownOpen) {
            setActionsVisibility(true);
        }
        else {
            setTimeout(() => {
                setActionsVisibility(false);
            }, 250);
        }
    }, [isDropDownOpen]);
    const isEditButtonOfOutlinedVariant = editButtonType === "outlined";
    const editButtonVariant = isEditButtonOfOutlinedVariant
        ? "neutral"
        : "progressive";
    const renderVideoButton = () => {
        if (type !== "video")
            return;
        return (React.createElement("button", { className: playButtonClass, onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.stopPropagation();
                    onPlayClick();
                }
            }, onClick: (e) => {
                e.stopPropagation();
                onPlayClick();
            }, "aria-label": "Play Video" },
            React.createElement(PlayFilled, { variant: "on", size: "small" })));
    };
    const renderEditModeOptions = () => {
        if (mode !== "edit")
            return null;
        if (dropdownOverlay && type === "image") {
            return (React.createElement(Dropdown, { align: { offset: [0, 8] }, overlay: dropdownOverlay, placement: "bottomRight", onVisibleChange: (visibleChange) => {
                    setIsDropDownOpen(visibleChange);
                }, className: optionButtonClass },
                React.createElement(IconButton, { dsVersion: "2.0", icon: React.createElement(PencilOutlined, null), variant: editButtonVariant, type: editButtonType, size: "medium", shouldStopPropagation: true, "aria-label": "More Option for preview", testId: getTestId({
                        testId: testId,
                        appendText: "edit",
                    }) })));
        }
        return (React.createElement(IconButton, { className: optionButtonClass, icon: React.createElement(DeleteOutlined, null), testId: getTestId({
                testId: testId,
                appendText: "edit",
            }), dsVersion: "2.0", variant: "destructive", type: "fill", size: "medium", "aria-label": "Delete Preview", onClick: (e) => {
                e.stopPropagation();
                onDeleteImageClick();
            } }));
    };
    const renderShowImageBody = () => {
        // Always show progress indicator until progress reaches 100
        if (progress !== 100) {
            return (React.createElement("div", { className: progressIndicatorClass, style: progressIndicatorStyles },
                React.createElement(ProgressIndicator, { variant: "preview-loader", progress: progress })));
        }
        if (disabled) {
            return null;
        }
        return (React.createElement(React.Fragment, null,
            React.createElement("div", { className: overlayClass, style: overlayStyles }, renderVideoButton()),
            renderEditModeOptions()));
    };
    return (React.createElement("div", { style: containerStyle, className: imageContainerClasses },
        React.createElement("img", { src: croppedImage, className: imageClasses, style: imageStyle, alt: altText }),
        renderShowImageBody()));
};
//# sourceMappingURL=ShowImage.js.map