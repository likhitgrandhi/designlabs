import React, { useRef } from "react";
import cx from "classnames";
import { CloseOutlined } from "@toddle-edu/ds-icons";
import { IconButton } from "../../deprecated/Button";
import { getTestId, noop } from "../../Utils/commonHelpers";
export const Chip = (props) => {
    const { children, icon, disabled = false, isClosable = false, onClose = noop, size = "small", testId, "aria-label": ariaLabel, } = props;
    const closeButtonRef = useRef(null);
    const containerClassesMap = {
        small: "h-7 px-2 gap-1 text-body-1 rounded-1.5",
        "x-small": "h-6 px-2 gap-0.5 text-body-2 rounded-1",
        "xx-small": "h-5 px-1.5 gap-0.5 text-body-3 rounded-0.5",
    };
    const containerClass = cx("flex items-center justify-center border-1 py-0.5", disabled
        ? "focus:outline-none border-borderSubtle bg-surfaceDisabled cursor-not-allowed"
        : "focus:outline-none focus-visible:ring-1 focus-visible:ring-interactiveTwoDefault focus-visible:border-interactiveTwoDefault border-borderSubtle bg-surfaceWhite hover:border-borderHover", containerClassesMap[size]);
    const textClass = cx("chip-text", {
        "text-textDisabled": disabled,
    });
    const iconButtonSizeMap = {
        small: "medium",
        "x-small": "small",
        "xx-small": "x-small",
    };
    const prefixIconSizeMap = {
        small: "x-small",
        "x-small": "xx-small",
        "xx-small": "xxx-small",
    };
    const getAriaLabel = () => {
        if (ariaLabel)
            return ariaLabel;
        if (typeof children === "string")
            return children;
        return undefined;
    };
    const handleOnKeyDown = (e) => {
        var _a;
        const isSpaceOrEnter = e.key === " " || e.key === "Enter";
        const shouldCloseChip = !isClosable && disabled;
        if (!isSpaceOrEnter || shouldCloseChip)
            return;
        (_a = closeButtonRef.current) === null || _a === void 0 ? void 0 : _a.click();
    };
    /*
      creating a wrapper element to avoid unnecessary sonarqube warnings due to
      non-native interactive elements
    */
    const WrapperElement = "span";
    return (React.createElement(WrapperElement, { "data-ds-version": "1.0", className: containerClass, tabIndex: disabled ? -1 : 0, "aria-disabled": disabled, onKeyDown: handleOnKeyDown, "aria-label": getAriaLabel(), "data-test-id": getTestId({ testId: testId, appendText: "chip" }) },
        !!icon &&
            React.cloneElement(icon, {
                size: prefixIconSizeMap[size],
                className: "mr-0.5",
            }),
        React.createElement("span", { className: textClass, dir: "auto" }, children),
        isClosable && (React.createElement(IconButton, { ref: closeButtonRef, icon: React.createElement(CloseOutlined, { variant: "default" }), size: iconButtonSizeMap[size], variant: "plain", onClick: onClose, "aria-label": "close tag", disabled: disabled, className: "chip-icon-button", tabIndex: -1, isCompact: true, testId: getTestId({ testId: testId, appendText: "chip-close" }) }))));
};
//# sourceMappingURL=Chip.js.map