import React, { useMemo } from "react";
import cx from "classnames";
import { UploadOutlined, SearchOutlined } from "@toddle-edu/ds-icons";
import { Dropdown, DropdownMenu, } from "../../../deprecated/Dropdown";
import { Button, ButtonDisclosure, } from "../../../deprecated/Button";
import { getTestId, noop } from "../../../Utils/commonHelpers";
import { parseRatio } from "../utils";
import _ from "lodash";
export const UploadImage = ({ ratio, icon, text, isPixabayEnabled, onAddFromPixabay = noop, dropdownOptions, onOptionClick = noop, testId, disabled, mode = "edit", t, dropdownOverlay: customDropdownOverlay, customUploadButton, customPixabayButton, minHeight, noImageText, variant = "outlined", borderType = "dashed", }) => {
    const parsedRatio = parseRatio(ratio).join("/");
    const isOutlinedVariant = variant === "outlined";
    const outlinedVariantClasses = cx("rounded-2 outline-1 outline-[var(--border-primary)] outline-offset-[-1px]", borderType === "dashed" ? "outline-dashed" : "outline");
    const plainVariantClasses = cx({
        "border-b-1 border-dashed border-primary bg-surface-secondary-enabled": variant === "plain",
    });
    const imageContainer = cx("flex flex-col justify-center items-center w-full px-6 text-center gap-y-2", { [outlinedVariantClasses]: isOutlinedVariant }, plainVariantClasses, mode === "edit"
        ? "bg-surface-primary-enabled"
        : "bg-surface-secondary-enabled", {
        "hover:outline-[var(--border-hover)] hover:bg-surface-primary-hover": mode === "edit" && !disabled,
    });
    const buttonContainer = "flex gap-y-2 gap-x-2 justify-center items-center flex-wrap";
    const containerStyle = {
        minWidth: ratio == "1:1" ? 160 : 256,
        aspectRatio: parsedRatio,
        minHeight,
    };
    const textClass = cx("text-body", disabled ? "text-disabled" : "text-secondary");
    const dropdownOverlay = customDropdownOverlay ||
        (dropdownOptions && dropdownOptions.length && onOptionClick && (React.createElement(DropdownMenu, { dsVersion: "2.0", options: dropdownOptions, shouldStopPropagation: true, onClick: ({ key }) => {
                onOptionClick(key);
            } })));
    const commonButtonProps = {
        dsVersion: "2.0",
        type: "outlined",
        variant: "neutral",
        size: "medium",
        shouldStopPropagation: true,
    };
    const textId = useMemo(() => _.uniqueId("upload-text-"), []);
    return (React.createElement("div", { className: imageContainer, style: containerStyle },
        icon &&
            React.cloneElement(icon, {
                variant: "subtle",
                disabled: disabled,
                className: disabled ? "icon-disabled" : "icon-secondary",
                size: "x-small",
            }),
        text && (React.createElement("span", { id: textId, "aria-hidden": mode === "edit", className: textClass }, mode === "view" ? noImageText !== null && noImageText !== void 0 ? noImageText : t("no_image_uploaded") : text)),
        mode === "edit" && (React.createElement("div", { className: buttonContainer },
            dropdownOverlay && (React.createElement(Dropdown, { align: { offset: [0, 8] }, overlay: dropdownOverlay, disabled: disabled }, customUploadButton ? (React.cloneElement(customUploadButton, commonButtonProps)) : (React.createElement(ButtonDisclosure, Object.assign({}, commonButtonProps, { icon: React.createElement(UploadOutlined, { size: "xx-small" }), "aria-describedby": textId }), t("upload"))))),
            !dropdownOverlay &&
                (customUploadButton ? (React.cloneElement(customUploadButton, Object.assign(Object.assign({}, commonButtonProps), { shouldStopPropagation: false, disabled: disabled }))) : (React.createElement(Button, Object.assign({}, commonButtonProps, { shouldStopPropagation: false, disabled: disabled, icon: React.createElement(UploadOutlined, { size: "xx-small" }), "aria-describedby": textId, testId: getTestId({
                        testId: testId,
                        appendText: "upload",
                    }) }), t("upload")))),
            isPixabayEnabled &&
                (customPixabayButton ? (React.cloneElement(customPixabayButton, Object.assign(Object.assign({}, commonButtonProps), { disabled: disabled }))) : (React.createElement(Button, Object.assign({}, commonButtonProps, { icon: React.createElement(SearchOutlined, { size: "xx-small" }), disabled: disabled, onClick: () => {
                        onAddFromPixabay();
                    }, "aria-describedby": textId, testId: getTestId({
                        testId: testId,
                        appendText: "pixabay",
                    }) }), t("search_image"))))))));
};
//# sourceMappingURL=UploadImage.js.map