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
import React, { forwardRef, useState, useRef, useImperativeHandle, useEffect, } from "react";
import cx from "classnames";
// TODO: absolute import for Utils
import { noop, getTestId, splitLegacyProps, } from "../../../Utils/commonHelpers";
import { SearchOutlined, CloseOutlined, } from "@toddle-edu/ds-icons";
import useDebounceCallback from "../../../hooks/useDebounceCallback";
import { useDSContext } from "../../../Utils/DSContext";
import { SearchInput as SearchInputV2, } from "../../../components/SearchInput";
const InputSizeStyleMap = {
    small: "ml-2 text-body-2",
    medium: "ml-2 text-body-2",
    large: "ml-2.5 text-body-1",
    "x-large": "ml-3 text-body-1",
};
const leadingIconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "x-small",
    "x-large": "x-small",
};
const trailingIconMarginMap = {
    small: "ml-1",
    medium: "ml-2",
    large: "ml-3",
    "x-large": "ml-4",
};
const DropdownSearchIconSizeMap = {
    small: "xxx-small",
    medium: "xx-small",
    large: "xx-small",
    "x-large": "xx-small",
};
const DropdownSearchInputWrapperStyleMap = {
    small: "px-4 py-1",
    medium: "px-4 py-1.5",
    large: "px-4 py-2",
    "x-large": "px-4 py-2",
};
const DropdownSearchInputFontStyleMap = {
    small: "text-body-s",
    medium: "text-body",
    large: "text-body-l",
    "x-large": "text-body-l",
};
const SearchInput = forwardRef((_a, ref) => {
    var { size = "medium", value = "", onChange = noop, placeholder, autoFocus, chip, isDropdownSearch = false, testId, disableDebounceOnSearch = false } = _a, rest = __rest(_a, ["size", "value", "onChange", "placeholder", "autoFocus", "chip", "isDropdownSearch", "testId", "disableDebounceOnSearch"]);
    const [inputValue, setValue] = useState(value);
    const delayedChange = useDebounceCallback(onChange, disableDebounceOnSearch ? 0 : 300);
    const inputRef = useRef(null);
    useEffect(() => {
        setValue(value);
    }, [value]);
    const clearInput = () => {
        setValue("");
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
        // TODO: will have to write a better type than HTMLInputElement
        // TODO: This gives TS error when we try to access clearInput method in SearchInput.stories.tsx, but the method clearInput works correctly
        return Object.assign(Object.assign({}, inputRef.current), { clearInput,
            focus,
            blur });
    });
    const iconSizeMap = isDropdownSearch
        ? DropdownSearchIconSizeMap
        : leadingIconSizeMap;
    const leadingIcon = (React.createElement(SearchOutlined, { variant: "subtle", size: iconSizeMap[size] }));
    const trailingIcon = (React.createElement(CloseOutlined, { variant: "subtle", className: "hover:text-textDefault", size: iconSizeMap[size] }));
    const InputWrapperSizeStyleMap = {
        small: "p-2 h-8 rounded-1.5",
        medium: "p-2 h-10 rounded-1.5",
        large: cx("h-12 rounded-2", chip ? "p-2 pr-3" : "py-2 px-3"),
        "x-large": cx("h-14 rounded-2.5", chip ? "p-3 pr-4" : "p-4"),
    };
    const InputWrapperStyleMap = isDropdownSearch
        ? DropdownSearchInputWrapperStyleMap
        : InputWrapperSizeStyleMap;
    const inputWrapperClasses = cx("w-full flex items-center", "text-input", !isDropdownSearch &&
        "border border-borderSubtle hover:border-borderHover", InputWrapperStyleMap[size]);
    const inputClasses = cx("w-full outline-none border-none flex-1 placeholder-textPlaceholder text-textDefault", isDropdownSearch
        ? DropdownSearchInputFontStyleMap[size]
        : InputSizeStyleMap[size], isDropdownSearch && "ml-3");
    const leadingIconClasses = "select-none flex items-center justify-center cursor-pointer";
    const trailingIconClasses = cx("flex ", {
        "cursor-pointer": inputValue.length > 0,
    }, !isDropdownSearch && trailingIconMarginMap[size], isDropdownSearch && "ml-3", "keyboard-focus-ring rounded-1");
    const onTrailingIconClick = (e) => {
        var _a;
        e.stopPropagation();
        setValue("");
        // after clearing the input, we need to focus on the input so that the user can continue typing
        (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        delayedChange("");
    };
    const onInputChange = (e) => {
        delayedChange(e.target.value);
        setValue(e.target.value);
    };
    const handleInputFocus = () => {
        if (!inputRef.current)
            return;
        inputRef.current.focus();
    };
    const _onTrailingIconClick = inputValue.length > 0 ? onTrailingIconClick : noop;
    const chipSizeMap = {
        small: "xx-small",
        medium: "x-small",
        large: "small",
        "x-large": "small",
    };
    return (React.createElement("div", { "data-ds-version": "1.0", className: inputWrapperClasses, onClick: handleInputFocus, role: "none" },
        chip ? (React.createElement("div", { role: "none", onClick: (e) => e.stopPropagation }, React.cloneElement(chip, {
            size: chipSizeMap[size],
        }))) : (React.createElement("span", { className: leadingIconClasses, "data-test-id": getTestId({ testId, appendText: "search-icon" }) }, leadingIcon)),
        React.createElement("input", Object.assign({}, rest, { 
            //eslint-disable-next-line
            autoFocus: autoFocus, dir: "auto", ref: inputRef, type: "search", className: inputClasses, value: inputValue, onChange: onInputChange, placeholder: placeholder, "data-test-id": getTestId({ testId, appendText: "search-input" }) })),
        inputValue.length > 0 && (React.createElement("button", { className: trailingIconClasses, onClick: (e) => _onTrailingIconClick(e), onKeyDown: (e) => e.key === "Enter" && _onTrailingIconClick(e), "data-test-id": getTestId({
                testId,
                appendText: "search-clear-button",
            }), tabIndex: 0, "aria-label": "Clear search field" }, trailingIcon))));
});
const SearchInputSelector = forwardRef((props, ref) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return (React.createElement(SearchInputV2, Object.assign({}, propsWithoutLegacy, { ref: ref })));
    }
    return React.createElement(SearchInput, Object.assign({}, propsWithoutLegacy, legacyProps, { ref: ref }));
});
SearchInputSelector.displayName = "SearchInput";
SearchInput.displayName = "SearchInput";
export { SearchInputSelector as SearchInput };
//# sourceMappingURL=SearchInput.js.map