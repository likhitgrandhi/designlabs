import React, { useMemo } from "react";
import cx from "classnames";
import { UploadOutlined, AddOutlined, SearchOutlined, } from "@toddle-edu/ds-icons";
import { Dropdown, DropdownMenu } from "../../Dropdown";
import { Button, ButtonDisclosure } from "../../Button";
import { getTestId, noop } from "../../../Utils/commonHelpers";
import { parseRatio } from "../../../components/Upload/utils";
import _ from "lodash";
export const UploadImage = ({ ratio, icon, text, isUnsplashEnabled, onAddFromUnsplash = noop, isPixabayEnabled, onAddFromPixabay = noop, dropdownOptions, onOptionClick = noop, testId, disabled, mode = "edit", t, dropdownOverlay: customDropdownOverlay, }) => {
    const parsedRatio = parseRatio(ratio).join("/");
    const imageContainer = cx("flex flex-col justify-center items-center rounded-2 w-full border-1 border-dashed border-borderDefault px-6 text-center", mode === "edit" ? "hover:border-borderHover" : "", ratio === "1:1" ? "gap-y-4" : "gap-y-2");
    const buttonContainer = "flex gap-y-2 gap-x-2 justify-center items-center flex-wrap";
    const containerStyle = {
        minWidth: ratio == "1:1" ? 160 : 280,
        aspectRatio: parsedRatio,
    };
    const textClass = cx("text-body-2", disabled ? "text-textDisabled" : "text-textSubtle");
    const dropdownOverlay = customDropdownOverlay ||
        (dropdownOptions && dropdownOptions.length && onOptionClick && (React.createElement(DropdownMenu, { options: dropdownOptions, onClick: ({ key }) => {
                onOptionClick(key);
            } })));
    const textId = useMemo(() => _.uniqueId("upload-text-"), []);
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: imageContainer, style: containerStyle },
            icon &&
                React.cloneElement(icon, { variant: "subtle", disabled: disabled }),
            text && (React.createElement("span", { id: textId, "aria-hidden": mode === "edit", className: textClass }, mode === "view" ? t("no_image_uploaded") : text)),
            mode === "edit" && (React.createElement("div", { className: buttonContainer },
                dropdownOverlay && (React.createElement(Dropdown, { overlay: dropdownOverlay, disabled: disabled },
                    React.createElement(ButtonDisclosure, { size: "small", variant: "outlined-subtle", icon: React.createElement(UploadOutlined, { size: "xxx-small", variant: "subtle" }), "aria-describedby": textId }, t("upload")))),
                !dropdownOverlay && (React.createElement(Button, { size: "small", variant: "outlined-subtle", icon: React.createElement(UploadOutlined, { size: "xxx-small", variant: "subtle" }), disabled: disabled, "aria-describedby": textId, testId: getTestId({
                        testId: testId,
                        appendText: "upload",
                    }) }, t("upload"))),
                isUnsplashEnabled && (React.createElement(Button, { size: "small", variant: "outlined-subtle", icon: React.createElement(AddOutlined, { size: "xxx-small", variant: "subtle" }), disabled: disabled, "aria-describedby": textId, onClick: (e) => {
                        e.stopPropagation();
                        onAddFromUnsplash();
                    }, testId: getTestId({
                        testId: testId,
                        appendText: "unsplash",
                    }) }, "Unsplash")),
                isPixabayEnabled && !isUnsplashEnabled && (React.createElement(Button, { size: "small", variant: "outlined-subtle", icon: React.createElement(SearchOutlined, { size: "xxx-small", variant: "subtle" }), disabled: disabled, "aria-describedby": textId, onClick: (e) => {
                        e.stopPropagation();
                        onAddFromPixabay();
                    }, testId: getTestId({
                        testId: testId,
                        appendText: "pixabay",
                    }) }, t("search_image"))))))));
};
//# sourceMappingURL=UploadImage.js.map