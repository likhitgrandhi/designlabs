import React, { cloneElement, isValidElement } from "react";
import _ from "lodash";
export const FILTER_MENU_HEIGHT = 378;
export const FILTER_MENU_WIDTH = 216;
export const FILTER_MENU_CASCADING_WIDTH = 344;
export const FILTER_MENU_CASCADING_MAX_HEIGHT = "calc(100vh - 250px)";
export const FILTER_MENU_CASCADING_SUBMENU_MAX_HEIGHT = 490;
const BUTTON_COMPONENTS = [
    "Button",
    "ButtonDisclosure",
    "IconButton",
    "IconDisclosure",
    "FilterLabelButton",
];
export const createMenuTrigger = (children, isActivated, disabled = false, ref) => {
    if (!isValidElement(children)) {
        return null;
    }
    const isButtonComponent = _.includes(BUTTON_COMPONENTS, children.type.displayName);
    const additionalProps = isButtonComponent ? { isActivated, disabled } : {};
    return (React.createElement("span", { className: "inline-flex", ref: ref }, cloneElement(children, additionalProps)));
};
//# sourceMappingURL=utils.js.map