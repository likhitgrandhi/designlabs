import React, { cloneElement, forwardRef } from "react";
import { Divider } from "../../components/Divider";
import cx from "classnames";
import { getTestId } from "../../Utils/commonHelpers";
export const Menu = forwardRef((props, forwardedRef) => {
    const { isMenuOpen, menuOptions = [], onOptionClick, focusedIndex, setFocusedIndex, setMouseUsage, testId, } = props;
    const menuOptionContainerClass = cx("px-3 py-2 flex items-center justify-start group cursor-pointer", "text-body-2 text-textSubtle ");
    return isMenuOpen && menuOptions.length > 0 ? (React.createElement("div", { className: "w-[260px] absolute left-0 bottom-0 py-2 rounded-2 max-h-[232px] overflow-y-auto bg-surfaceWhite", style: {
            boxShadow: "0px 5px 10px 0px rgba(0, 46, 57, 0.15)",
            transform: "translateY(calc(100% + 4px))",
        } }, menuOptions.map((option, index) => {
        return (option === null || option === void 0 ? void 0 : option.isDivider) ? (React.createElement(Divider, { key: option.key + index })) : (React.createElement("div", { key: option.key, className: cx(menuOptionContainerClass, {
                "bg-surfaceHover text-textDefault": focusedIndex === index,
            }), onMouseMove: () => {
                setMouseUsage(true);
                setFocusedIndex(index);
            }, onClick: () => onOptionClick(option), ref: focusedIndex === index ? forwardedRef : null, "data-test-id": getTestId({
                testId: testId,
                appendText: `menu-item-${option.key}`,
            }) },
            React.createElement("div", { className: "flex mr-2" }, option.icon
                ? cloneElement(option.icon, {
                    className: focusedIndex === index
                        ? "text-iconHover"
                        : "text-iconSubtle",
                })
                : null),
            option.label));
    }))) : null;
});
//# sourceMappingURL=Menu.js.map