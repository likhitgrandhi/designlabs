import React, { useEffect, useState } from "react";
import cx from "classnames";
import { UploadOutlined, UnsplashColored, DeleteOutlined, SearchOutlined, CropOutlined, PencilOutlined, PlayFilled, } from "@toddle-edu/ds-icons";
import { getTestId, noop } from "../../../Utils/commonHelpers";
import { Dropdown, DropdownMenu } from "../../Dropdown";
import { ProgressIndicator } from "../../../components/ProgressIndicator";
import { IconButton } from "../../Button";
import { parseRatio } from "../../../components/Upload/utils";
export const ShowImage = ({ ratio, onUploadFromDevice, croppedImage, setSourceImage = noop, setCroppedImage = noop, progress, onAddFromUnsplash, onDeleteClick = noop, dropdownOptions, onOptionClick, isUnsplashEnabled, isPixabayEnabled, onAddFromPixabay = noop, testId, disabled, isCropModalOpen, mode = "edit", type = "image", setCropModal = noop, allowCrop = false, onPlayClick = noop, altText = type === "video"
    ? "User uploaded video preview"
    : "User uploaded image preview", t, }) => {
    const [actionsVisibility, setActionsVisibility] = useState(false);
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const parsedRatio = parseRatio(ratio).join("/");
    const containerStyle = {
        minWidth: ratio == "1:1" ? 160 : 280,
        aspectRatio: parsedRatio,
    };
    const imageContainerClasses = cx("w-full rounded-2 bg-cover bg-no-repeat bg-center group relative", progress == 100 && mode === "edit"
        ? "border-1 border-dashed border-borderDefault hover:border-borderHover"
        : "");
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
        if (key === "UNSPLASH" && isUnsplashEnabled && onAddFromUnsplash)
            onAddFromUnsplash();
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
            label: !isUnsplashEnabled && !isPixabayEnabled ? t("upload_new") : t("device"),
            icon: React.createElement(UploadOutlined, { size: "xx-small" }),
        },
        ...(isUnsplashEnabled
            ? [
                {
                    key: "UNSPLASH",
                    label: "Unsplash",
                    icon: React.createElement(UnsplashColored, { size: "xx-small" }),
                },
            ]
            : []),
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
    dropdownOptions =
        (dropdownOptions !== null && dropdownOptions !== void 0 ? dropdownOptions : defaultDropdown).length == 1
            ? dropdownOptions !== null && dropdownOptions !== void 0 ? dropdownOptions : defaultDropdown
            : [
                {
                    key: "UPLOAD GROUP",
                    isItemGroup: true,
                    label: t("upload_new_from"),
                    options: dropdownOptions !== null && dropdownOptions !== void 0 ? dropdownOptions : defaultDropdown,
                },
            ];
    /**
     * Merge options/defaultOptions with fixed options
     */
    dropdownOptions = [...dropdownOptions, ...fixedOptions];
    const dropdownOverlay = dropdownOptions &&
        dropdownOptions.length &&
        optionClick && (React.createElement(DropdownMenu, { options: dropdownOptions, onClick: ({ key }) => {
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
    };
    const overlayClass = cx("w-full flex justify-center items-center p-2 absolute rounded-2 top-0", mode === "view"
        ? ""
        : "group-hover:bg-black/20 group-focus-within:bg-black/20 visible");
    const optionButtonClass = cx("absolute bottom-2 right-2", actionsVisibility
        ? "inline-flex"
        : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100");
    const progressIndicatorStyles = {
        aspectRatio: parsedRatio,
    };
    const progressIndicatorClass = cx("flex justify-start p-3 rounded-2 bg-surfaceDark/75 w-full absolute top-0");
    const playButtonClass = "bg-black/70 rounded-full h-16 w-16 flex items-center justify-center cursor-pointer focus-visible:ring-2 focus-visible:ring-interactiveTwoDefault focus-visible:ring-offset-1 outline-none";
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
    return (React.createElement("div", { style: containerStyle, className: imageContainerClasses },
        React.createElement("img", { src: croppedImage, className: cx("w-full h-full object-cover block rounded-2"), style: imageStyle, alt: altText }),
        progress == 100 ? (!disabled ? (React.createElement(React.Fragment, null,
            React.createElement("div", { className: overlayClass, style: overlayStyles }, renderVideoButton()),
            mode === "edit" &&
                (dropdownOverlay && type === "image" ? (React.createElement(Dropdown, { overlay: dropdownOverlay, placement: "bottomRight", onVisibleChange: (visibleChange) => {
                        setIsDropDownOpen(visibleChange);
                    }, className: optionButtonClass },
                    React.createElement(IconButton, { icon: React.createElement(PencilOutlined, null), variant: "plain-default", "aria-label": "More Option for preview", size: "medium", testId: getTestId({
                            testId: testId,
                            appendText: "edit",
                        }) }))) : (React.createElement(IconButton, { className: optionButtonClass, icon: React.createElement(DeleteOutlined, null), testId: getTestId({
                        testId: testId,
                        appendText: "edit",
                    }), variant: "plain-default", "aria-label": "Delete Preview", size: "medium", onClick: (e) => {
                        e.stopPropagation();
                        onDeleteImageClick();
                    } }))))) : null) : (React.createElement("div", { className: progressIndicatorClass, style: progressIndicatorStyles },
            React.createElement(ProgressIndicator, { variant: "preview-loader", progress: progress })))));
};
//# sourceMappingURL=ShowImage.js.map