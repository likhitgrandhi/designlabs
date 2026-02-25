import React from "react";
import { Button, IconButton } from "../../deprecated/Button";
import { Dropdown, DropdownMenu } from "../Dropdown";
import { Tooltip } from "../../deprecated/Tooltip";
import { ToolbarSeparator } from "./BulkActionToolbar";
import { getTestId } from "../../Utils/commonHelpers";
const RenderDropdown = ({ key, onClick, options, isIconButton, label, icon, disabled, testId, }) => {
    return (React.createElement(Dropdown, { align: { offset: [0, 16] }, overlay: React.createElement(DropdownMenu, { onClick: (e) => {
                onClick(e.key);
            }, options: options }) }, isIconButton ? (React.createElement(Tooltip, { tooltip: label, dsVersion: "2.0" },
        React.createElement(IconButton, { icon: icon, type: "plain", variant: "neutral", disabled: disabled, "aria-label": label, dsVersion: "2.0", "data-test-id": getTestId({
                testId: testId,
                appendText: `toolbar-dropdown-button-${key}`,
            }) }))) : (React.createElement(Button, { icon: icon, type: "plain", variant: "neutral", dsVersion: "2.0", "data-test-id": getTestId({
            testId: testId,
            appendText: `toolbar-dropdown-button-${key}`,
        }) }, label))));
};
export const ToolbarButton = ({ key, icon, disabled = false, label, showLabel = false, hasDivider, isSubMenu, options, children, onClick, testId, optionKey, disabledTooltip, }) => {
    if (children)
        return children;
    const shouldRenderButtonWithLabel = icon && showLabel && label;
    const renderSubMenu = icon && isSubMenu && options && options.length > 0;
    const getAriaLabel = () => {
        if (disabled && disabledTooltip) {
            return `${label}, ${disabledTooltip}`;
        }
        return label;
    };
    return (React.createElement(React.Fragment, null,
        renderSubMenu ? (React.createElement(RenderDropdown, { key: key, onClick: onClick, options: options, isIconButton: !shouldRenderButtonWithLabel, label: label, icon: icon, disabled: disabled, testId: testId })) : shouldRenderButtonWithLabel ? (React.createElement(Tooltip, { tooltip: disabledTooltip, dsVersion: "2.0", visible: disabled && !!disabledTooltip },
            React.createElement(Button, { onClick: () => onClick(optionKey), icon: icon, disabled: disabled, "aria-label": getAriaLabel(), type: "plain", variant: "neutral", dsVersion: "2.0", "data-test-id": getTestId({
                    testId: testId,
                    appendText: `toolbar-button-${optionKey}`,
                }) }, label))) : (React.createElement(Tooltip, { tooltip: label, dsVersion: "2.0" },
            React.createElement(IconButton, { icon: icon, type: "plain", variant: "neutral", "aria-label": label, disabled: disabled, onClick: () => onClick(optionKey), dsVersion: "2.0", "data-test-id": getTestId({
                    testId: testId,
                    appendText: `toolbar-button-${optionKey}`,
                }) }))),
        hasDivider && React.createElement(ToolbarSeparator, null)));
};
//# sourceMappingURL=ToolbarButton.js.map