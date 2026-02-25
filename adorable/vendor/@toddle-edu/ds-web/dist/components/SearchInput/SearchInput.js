var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React, { forwardRef, useState, useRef, useImperativeHandle, useEffect, isValidElement, } from "react";
import cx from "classnames";
import { noop, getTestId } from "../../Utils/commonHelpers";
import { SearchOutlined, CloseOutlined, } from "@toddle-edu/ds-icons";
import useDebounceCallback from "../../hooks/useDebounceCallback";
import { useKeyboardShortcutsContext } from "../../Utils/KeyboardShortcutsContext";
import useKeyboardShortcuts from "../../hooks/useKeyboardShortcuts";
import _ from "lodash";
import { Badge } from "../../deprecated/Badge";
const InputSizeStyleMap = {
    small: "text-body-s",
    medium: "text-body",
    large: "text-body",
};
const shortcutBadgeSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
};
const leadingIconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "xx-small",
};
const DropdownSearchIconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "xx-small",
};
const DropdownSearchInputWrapperStyleMap = {
    small: "px-4 py-1",
    medium: "h-8 px-4 py-1.5",
    large: "px-4 py-2",
};
const DropdownSearchInputFontStyleMap = {
    small: "text-body-s",
    medium: "text-body",
    large: "text-body-l",
};
const CommonStyleMap = {
    small: "gap-1 rounded-1",
    medium: "gap-1.5 rounded-1.5 h-9",
    large: "gap-2 rounded-2 h-11",
};
const WithChipStyles = {
    small: "py-1 pl-1 pr-2",
    medium: " py-2 pl-1.5 pr-2.5",
    large: "p-2",
};
const WithoutChipStyles = {
    small: "py-1.5 px-2",
    medium: "py-2 px-2.5",
    large: "p-2",
};
export const SearchInput = forwardRef((_a, ref) => {
    var { size = "medium", value = "", onChange = noop, placeholder, autoFocus, chip, isDropdownSearch = false, testId, disableDebounceOnSearch = false, disabled = false, focusSearchBySlash = false } = _a, rest = __rest(_a, ["size", "value", "onChange", "placeholder", "autoFocus", "chip", "isDropdownSearch", "testId", "disableDebounceOnSearch", "disabled", "focusSearchBySlash"]);
    const [inputValue, setInputValue] = useState(value);
    const delayedChange = useDebounceCallback(onChange, disableDebounceOnSearch ? 0 : 300);
    const inputRef = useRef(null);
    useEffect(() => {
        setInputValue(value);
    }, [value]);
    const clearInput = () => {
        setInputValue("");
    };
    const focus = (options) => {
        var _a;
        (_a = inputRef === null || inputRef === void 0 ? void 0 : inputRef.current) === null || _a === void 0 ? void 0 : _a.focus(options);
    };
    const blur = () => {
        var _a;
        (_a = inputRef === null || inputRef === void 0 ? void 0 : inputRef.current) === null || _a === void 0 ? void 0 : _a.blur();
    };
    useImperativeHandle(ref, () => {
        // To-do: will have to write a better type than HTMLInputElement
        // To-do: This gives TS error when we try to access clearInput method in SearchInput.stories.tsx, but the method clearInput works correctly
        return Object.assign(Object.assign({}, inputRef.current), { clearInput,
            focus,
            blur });
    });
    // To-do: check the sizes for when the search is used inside dropdown v2
    const iconSizeMap = isDropdownSearch
        ? DropdownSearchIconSizeMap
        : leadingIconSizeMap;
    const searchOutlinedIconClasses = cx("search-input-leading-icon icon-secondary", disabled && "cursor-not-allowed !icon-disabled");
    const leadingIcon = (React.createElement(SearchOutlined, { className: searchOutlinedIconClasses, disabled: disabled, size: iconSizeMap[size] }));
    const trailingIcon = (React.createElement(CloseOutlined, { className: `icon-secondary ${disabled && "cursor-not-allowed !icon-disabled"}`, size: iconSizeMap[size] }));
    const InputWrapperStyleMap = isValidElement(chip)
        ? WithChipStyles
        : WithoutChipStyles;
    const inputWrapperClasses = cx("w-full flex items-center", disabled
        ? "bg-surface-primary-disabled cursor-not-allowed"
        : "bg-surface-primary-enabled search-input", !isDropdownSearch && "border border-secondary", !isDropdownSearch && !disabled && "hover:border-[var(--border-hover)]", { [CommonStyleMap[size]]: !isDropdownSearch }, isDropdownSearch
        ? DropdownSearchInputWrapperStyleMap[size]
        : InputWrapperStyleMap[size]);
    const inputClasses = cx("w-full outline-none border-none flex-1 h-full text-primary", "placeholder-[var(--text-placeholder)]", isDropdownSearch
        ? DropdownSearchInputFontStyleMap[size]
        : InputSizeStyleMap[size], isDropdownSearch && "ml-3", disabled
        ? "cursor-not-allowed bg-surface-primary-disabled"
        : "bg-surface-primary-enabled");
    const leadingIconClasses = "select-none flex items-center justify-center cursor-pointer";
    const trailingIconClasses = cx("flex keyboard-focus-ring rounded-1", {
        "cursor-pointer": inputValue.length > 0,
        "pointer-events-none": disabled,
    });
    const onTrailingIconClick = (e) => {
        var _a;
        e.stopPropagation();
        setInputValue("");
        // after clearing the input, we need to focus on the input so that the user can continue typing
        (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        delayedChange("");
    };
    const onInputChange = (e) => {
        delayedChange(e.target.value);
        setInputValue(e.target.value);
    };
    const _onTrailingIconClick = inputValue.length > 0 ? onTrailingIconClick : noop;
    const handleInputFocus = () => {
        if (!inputRef.current)
            return;
        inputRef.current.focus();
    };
    const handleShortcuts = (pressedKeys) => {
        var _a, _b, _c;
        const { code, shiftKey, altKey, metaKey, ctrlKey } = (_a = _.first(pressedKeys)) !== null && _a !== void 0 ? _a : {
            code: "",
            shiftKey: false,
            altKey: false,
            metaKey: false,
            ctrlKey: false,
        };
        if (code === "Slash" && !shiftKey && !altKey && !metaKey && !ctrlKey) {
            (_c = (_b = inputRef.current) === null || _b === void 0 ? void 0 : _b.focus) === null || _c === void 0 ? void 0 : _c.call(_b);
            return true;
        }
        return false;
    };
    const { areShortcutsEnabled } = useKeyboardShortcutsContext();
    useKeyboardShortcuts({
        handleShortcuts,
        areShortcutsEnabled: areShortcutsEnabled && focusSearchBySlash,
    });
    const inputHasText = inputValue.length > 0;
    const shouldDisplayShorcutBadge = areShortcutsEnabled && focusSearchBySlash && !inputHasText;
    return (React.createElement("div", { "data-ds-version": "2.0", className: inputWrapperClasses, role: "none", onClick: handleInputFocus },
        chip ? (React.createElement("div", { role: "none", onClick: (e) => e.stopPropagation() }, React.cloneElement(chip, {
            size: "medium",
            disabled: disabled,
        }))) : (React.createElement("span", { className: leadingIconClasses, "data-test-id": getTestId({ testId, appendText: "search-icon" }) }, leadingIcon)),
        React.createElement("input", Object.assign({}, rest, { 
            //eslint-disable-next-line
            autoFocus: autoFocus, disabled: disabled, ref: inputRef, dir: "auto", type: "search", className: inputClasses, value: inputValue, onChange: onInputChange, placeholder: placeholder, "data-test-id": getTestId({ testId, appendText: "search-input" }) })),
        inputHasText && (React.createElement("button", { className: trailingIconClasses, onClick: (e) => _onTrailingIconClick(e), onKeyDown: (e) => e.key === "Enter" && _onTrailingIconClick(e), "data-test-id": getTestId({
                testId,
                appendText: "search-clear-button",
            }), "aria-label": "Clear search field" }, trailingIcon)),
        shouldDisplayShorcutBadge && (React.createElement("span", { className: "search-input-shortcut", "aria-hidden": true },
            React.createElement(Badge, { shape: "square", size: shortcutBadgeSizeMap[size], dsVersion: "2.0", disabled: disabled, type: "shortcut", shortcut: { code: "Slash" } })))));
});
SearchInput.displayName = "SearchInput";
//# sourceMappingURL=SearchInput.js.map