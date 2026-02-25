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
import React, { useState, useEffect, useRef, useMemo } from "react";
import { Dropdown as AntDropdown } from "antd";
import { ChevronDownOutlined, ChevronUpOutlined } from "@toddle-edu/ds-icons";
import MenuContext from "./context/MenuContext";
import { getDownIconVariantForButton, getUpIconVariantForButton, fallbackPressedKey, fallbackShortcutObject, getShortcutEqualityStatus, EQUAL, } from "../../Utils/commonHelpers";
import { RightDropdownButtonStyleMap, RightDropdownButtonVariantActiveStyleMap, RightDropdownButtonVariantDisabledStyleMap, RightDropdownButtonVariantStyleMap, } from "./commonStyles";
import cx from "classnames";
import _ from "lodash";
import { useDSContext } from "../../Utils/DSContext";
import useKeyboardShortcuts from "../../hooks/useKeyboardShortcuts";
import { useKeyboardShortcutsContext } from "../../Utils/KeyboardShortcutsContext";
import _first from "lodash/first";
import composeRefs from "@seznam/compose-react-refs";
const getDropdownDefaultProps = (_a) => {
    var { overlay, children = React.createElement("span", null, " dropdown trigger"), trigger = ["click"], destroyPopupOnHide = true, initialSelectedItem = {} } = _a, rest = __rest(_a, ["overlay", "children", "trigger", "destroyPopupOnHide", "initialSelectedItem"]);
    return Object.assign({ overlay,
        children,
        trigger,
        destroyPopupOnHide,
        initialSelectedItem }, rest);
};
const RightDropdownButton = React.forwardRef((props, ref) => {
    const { size = "medium", variant = "outlined-subtle", disabled = false, onClick, isActivated, rightButtonHover = false, shouldStopPropagation = false, 
    // extracting `type` here as rest props would be passed to button, and button doesn't have `type` prop defined.
    type: _ } = props, rest = __rest(props, ["size", "variant", "disabled", "onClick", "isActivated", "rightButtonHover", "shouldStopPropagation", "type"]);
    const rightDropdownButtonClasses = cx("flex items-center justify-center outline-none focus:outline-none group/btn focus-visible:ring-offset-1 focus-visible:ring-2 focus-visible:ring-interactiveTwoDefault ", RightDropdownButtonStyleMap[size], {
        "border-l-borderHover": variant === "outlined-subtle" && rightButtonHover && !isActivated,
        "border-l-borderDarkHover": variant === "outlined" && rightButtonHover && !isActivated,
        "cursor-not-allowed": disabled,
        [RightDropdownButtonVariantDisabledStyleMap[variant]]: disabled,
        [RightDropdownButtonVariantActiveStyleMap[variant]]: !disabled && isActivated,
        [RightDropdownButtonVariantStyleMap[variant]]: !disabled && !isActivated,
    }, props.className);
    const iconClasses = cx(!disabled && (variant === "outlined" || variant === "dismissive")
        ? "group-hover/btn:text-iconHover"
        : "");
    return (React.createElement("button", Object.assign({}, rest, { onClick: (e) => {
            if (shouldStopPropagation) {
                e.stopPropagation();
            }
            if (onClick)
                onClick(e);
        }, className: rightDropdownButtonClasses, disabled: disabled, ref: ref, "aria-expanded": isActivated, "aria-haspopup": "menu", "data-ds-version": "1.0" }), props.icon &&
        React.cloneElement(props.icon, {
            disabled,
            variant: isActivated
                ? getUpIconVariantForButton(variant)
                : getDownIconVariantForButton(variant),
            className: iconClasses,
        })));
});
RightDropdownButton.displayName = "SplitDropdownButton";
const RightDropdownButtonV2 = React.forwardRef((props, ref) => {
    const { size = "medium", variant = "primary", type = "fill", disabled = false, onClick, isActivated, rightButtonHover = false, shouldStopPropagation = false, shortcut } = props, //Q: Does it make sense to have different shortcuts for the trigger and the split button?Need to confirm with the designer
    rest = __rest(props, ["size", "variant", "type", "disabled", "onClick", "isActivated", "rightButtonHover", "shouldStopPropagation", "shortcut"]);
    const sizeMap = {
        large: "h-11",
        medium: "h-9",
        small: "h-7",
        "x-small": "h-6",
    };
    const inlineButtonSizeMap = {
        large: "h-6 ",
        medium: "h-5",
        small: "h-4",
        "x-small": "h-4",
    };
    const rightButtonV2SpacingMap = {
        large: "pl-2 pr-2.5 rounded-r-2",
        medium: "pl-1.5 pr-2 rounded-r-1.5",
        small: "px-1.5 rounded-r-1",
        "x-small": "px-1.5 rounded-r-1",
    };
    const rightButtonV2BackgroundColorMap = {
        fill: {
            primary: "bg-interactive-primary hover:bg-interactive-primary-hover focus-visible:bg-interactive-primary-hover",
            neutral: "bg-interactive-neutral hover:bg-interactive-neutral-hover focus-visible:bg-interactive-neutral-hover",
            progressive: "bg-interactive-semantic-info hover:bg-interactive-semantic-info-hover focus-visible:bg-interactive-semantic-info-hover",
            destructive: "bg-interactive-semantic-error focus-visible:bg-interactive-semantic-error-hover hover:bg-interactive-semantic-error-hover",
        },
        outlined: {
            primary: "bg-transparent",
            neutral: "bg-surface-primary-enabled text-primary hover:bg-surface-primary-hover focus-visible:bg-surface-primary-hover",
            progressive: "bg-transparent",
            destructive: "bg-transparent",
        },
        plain: {
            primary: "bg-transparent",
            neutral: "bg-transparent hover:bg-surface-primary-hover focus-visible:bg-surface-primary-hover",
            progressive: "bg-transparent",
            destructive: "bg-transparent",
        },
        inline: {
            primary: "bg-transparent",
            neutral: "bg-transparent",
            progressive: "bg-transparent",
            destructive: "bg-transparent",
        },
    };
    const activatedButtonMap = {
        fill: {
            primary: "bg-interactive-primary-hover",
            neutral: "bg-interactive-neutral-hover",
            progressive: "bg-interactive-semantic-info-hover",
            destructive: "bg-interactive-semantic-error-hover",
        },
        outlined: {
            primary: "",
            neutral: "bg-surface-primary-active",
            progressive: "",
            destructive: "",
        },
        plain: {
            primary: "",
            neutral: "bg-surface-primary-hover",
            progressive: "",
            destructive: "",
        },
        inline: {
            primary: "",
            neutral: "",
            progressive: "",
            destructive: "",
        },
    };
    const getRightButtonBackgroundClasses = () => {
        if (disabled) {
            return type === "fill" || type === "outlined"
                ? "bg-surface-primary-disabled"
                : "bg-none";
        }
        else if (isActivated)
            return activatedButtonMap[type][variant];
        return rightButtonV2BackgroundColorMap[type][variant];
    };
    const rightDropdownButtonClasses = cx(
    // remove fixed height once fixed from v2 end
    "flex items-center justify-center outline-none keyboard-focus-ring focus:outline-none group/btn", type === "inline" ? inlineButtonSizeMap[size] : sizeMap[size], rightButtonV2SpacingMap[size], "border-l-0", {
        "cursor-not-allowed text-disabled": disabled,
        "border-disabled border-1": disabled && type === "outlined",
        "border border-1 border-secondary hover:border-hover focus-visible:border-hover": !disabled && type === "outlined",
    }, getRightButtonBackgroundClasses(), props.className);
    const activatedIconMap = {
        fill: {
            primary: "icon-reverse",
            neutral: "icon-reverse",
            progressive: "icon-reverse",
            destructive: "icon-reverse",
        },
        outlined: {
            primary: "",
            neutral: "icon-active",
            progressive: "icon-semantic-info",
            destructive: "icon-semantic-error",
        },
        plain: {
            primary: "",
            neutral: "icon-active",
            progressive: "",
            destructive: "",
        },
        inline: {
            primary: "",
            neutral: "",
            progressive: "icon-active",
            destructive: "icon-active",
        },
    };
    const iconColorMap = (() => {
        if (disabled)
            return "icon-disabled";
        if (isActivated) {
            return activatedIconMap[type][variant];
        }
        if (type === "fill") {
            return "text-reverse";
        }
        if (type === "outlined") {
            if (variant === "neutral")
                return "icon-primary";
            if (variant === "progressive")
                return "icon-semantic-info";
            return "icon-semantic-error";
        }
        if (type === "plain") {
            return "icon-primary group-hover/btn:icon-hover";
        }
        if (type === "inline") {
            return "icon-secondary group-hover/btn:icon-hover";
        }
        if (variant === "progressive") {
            return "icon-semantic-info";
        }
        return "icon-semantic-error";
    })();
    const rightButtonSpliterPadding = {
        large: "py-2.5",
        medium: "py-2",
        small: "py-1.5",
        "x-small": "py-1.5",
    };
    const rightButtonSpliterSizeMap = {
        large: "h-6",
        medium: "h-5",
        small: "h-4",
        "x-small": "h-3",
    };
    const rightButtonSpliterColor = (() => {
        if (disabled)
            return "border-disabled";
        if (type === "fill")
            return "border-secondary";
        if (type === "plain")
            return "border-secondary";
        if (variant === "neutral")
            return "border-secondary";
        if (variant === "progressive")
            return "border-semantic-info";
        if (variant === "destructive")
            return "border-semantic-error";
        return "border-disabled";
    })();
    const RightButtonSpliter = () => {
        const rightButtonSpliterClasses = cx("border-l-1", rightButtonSpliterColor, rightButtonSpliterSizeMap[size]);
        return React.createElement("div", { className: rightButtonSpliterClasses });
    };
    const rightButtonSpliterBackgroundColor = {
        fill: {
            primary: "bg-interactive-primary",
            neutral: "bg-interactive-neutral",
            progressive: "bg-interactive-semantic-info",
            destructive: "bg-interactive-semantic-error",
        },
        outlined: {
            primary: "bg-transparent",
            neutral: "bg-surface-primary-enabled border-t-1 border-b-1 border-secondary",
            progressive: "bg-transparent border-t-1 border-b-1 border-semantic-info",
            destructive: "bg-transparent border-t-1 border-b-1 border-semantic-error",
        },
        plain: {
            primary: "bg-transparent",
            neutral: "bg-transparent",
            progressive: "bg-transparent",
            destructive: "bg-transparent",
        },
        inline: {
            primary: "bg-transparent",
            neutral: "bg-transparent",
            progressive: "bg-transparent",
            destructive: "bg-transparent",
        },
    };
    const rightButtonIconSizeMap = {
        large: "x-small",
        medium: "xx-small",
        small: "xxx-small",
        "x-small": "xxx-small",
    };
    const spliterContainerClasses = cx("flex items-center justify-center", sizeMap[size], rightButtonSpliterPadding[size], {
        // NOTE: figure the use of this text-[#ABABAB] class
        "cursor-not-allowed text-disabled": disabled,
        "border-t-1 border-b-1 border-disabled": disabled && type === "outlined",
    }, disabled && (type === "fill" || type === "outlined")
        ? "bg-surface-primary-disabled"
        : rightButtonSpliterBackgroundColor[type][variant]);
    const splitButtonRef = useRef(null);
    const handleShortcuts = (pressedKeys) => {
        var _a, _b, _c;
        const pressedKey = (_a = _first(pressedKeys)) !== null && _a !== void 0 ? _a : fallbackPressedKey;
        if (getShortcutEqualityStatus(pressedKey, shortcut !== null && shortcut !== void 0 ? shortcut : fallbackShortcutObject) === EQUAL) {
            (_c = (_b = splitButtonRef === null || splitButtonRef === void 0 ? void 0 : splitButtonRef.current) === null || _b === void 0 ? void 0 : _b.click) === null || _c === void 0 ? void 0 : _c.call(_b);
            return true;
        }
        return false;
    };
    const { areShortcutsEnabled } = useKeyboardShortcutsContext();
    useKeyboardShortcuts({
        areShortcutsEnabled: areShortcutsEnabled && !!shortcut,
        handleShortcuts,
    });
    const mergedRef = composeRefs(ref, splitButtonRef);
    return (React.createElement("div", { className: "flex items-center", "data-ds-version": "2.0", onClick: (e) => shouldStopPropagation && e.stopPropagation() },
        React.createElement("div", { 
            // remove fixed height from here once fixed from button V2
            className: spliterContainerClasses },
            React.createElement(RightButtonSpliter, null)),
        React.createElement("button", Object.assign({}, rest, { onClick: onClick, className: rightDropdownButtonClasses, disabled: disabled, ref: mergedRef, "aria-expanded": isActivated, "aria-haspopup": "menu" }), props.icon &&
            React.cloneElement(props.icon, {
                disabled,
                size: rightButtonIconSizeMap[size],
                className: iconColorMap,
            }))));
});
RightDropdownButtonV2.displayName = "SplitDropdownButton";
const SplitButtonDropdown = (props) => {
    var _a, _b, _c, _d, _e;
    const { dsVersion: contextDsVersion } = useDSContext();
    const [isVisible, setIsVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState((_a = props.initialSelectedItem) !== null && _a !== void 0 ? _a : {});
    const [showSelection, setShowSelection] = useState(false);
    const [selectionType, setSelectionType] = useState("tick");
    const [rightButtonHover, setRightButtonHover] = useState(false);
    // Why we need a key:
    // - Adding a key forces React to completely remount the component, clearing
    //   stale DOM references and fixing rendering issues (eg: menu not opening on tab switches )
    //
    // Why useMemo with empty dependency array:
    // - Without useMemo, _.uniqueId() would generate a new key on every render,
    //   causing unnecessary remounts and breaking animations
    // - Empty dependency array [] ensures the key only changes when the component
    //   itself is unmounted and remounted
    const dropdownKey = useMemo(() => _.uniqueId("dropdown-"), []);
    useEffect(() => {
        var _a;
        setSelectedItem((_a = props.initialSelectedItem) !== null && _a !== void 0 ? _a : {});
    }, [props.initialSelectedItem]);
    const _f = getDropdownDefaultProps(props), { children, getPopupContainer, overlay } = _f, rest = __rest(_f, ["children", "getPopupContainer", "overlay"]);
    let updatedOverlay = overlay;
    if (typeof overlay === "object") {
        updatedOverlay = React.cloneElement(overlay, {
            isVisible: isVisible,
        });
    }
    const splitDropdownButtonDsVersion = (() => {
        var _a;
        if (contextDsVersion === "2.0")
            return "2.0";
        return (_a = children.props.dsVersion) !== null && _a !== void 0 ? _a : "1.0";
    })();
    const { splitButtonShortcut } = props;
    const { size, variant = "primary", } = (_c = (_b = React.Children.only(children)) === null || _b === void 0 ? void 0 : _b.props) !== null && _c !== void 0 ? _c : {};
    const { size: v2ButtonSize, variant: v2ButtonVariant, type: v2ButtonType, shouldStopPropagation, } = (_e = (_d = React.Children.only(children)) === null || _d === void 0 ? void 0 : _d.props) !== null && _e !== void 0 ? _e : {};
    const leftButtonClasses = cx("rounded-r-0 border-r-0", {
        [v2ButtonSize === "large" ? "pr-2" : "pr-1.5"]: splitDropdownButtonDsVersion === "2.0",
    });
    const splitButtonLeftId = useMemo(() => {
        return _.uniqueId("split-dropdown-button-");
    }, []);
    const id = children.props.id || splitButtonLeftId;
    const rightButtonRef = useRef(null);
    const menuContextvalue = useMemo(() => ({
        selectedItem,
        setSelectedItem,
        showSelection,
        setShowSelection,
        isActivated: isVisible,
        setIsActivated: setIsVisible,
        selectionType,
        setSelectionType,
        triggerRef: rightButtonRef,
    }), [selectedItem, showSelection, isVisible, selectionType]);
    return (React.createElement(MenuContext.Provider, { value: menuContextvalue },
        React.createElement("div", { className: "flex items-center", role: "none", onKeyDown: (e) => {
                if (e.key === "Escape") {
                    if (rightButtonRef.current) {
                        rightButtonRef.current.focus();
                    }
                    setIsVisible(false);
                    e.stopPropagation();
                }
            } },
            React.cloneElement(children, {
                id: children.props.id || id,
                className: leftButtonClasses,
                disabled: props.disabled,
                onMouseEnter: () => setRightButtonHover(true),
                onMouseLeave: () => setRightButtonHover(false),
            }),
            React.createElement(AntDropdown, Object.assign({}, rest, { key: dropdownKey, overlay: updatedOverlay, getPopupContainer: getPopupContainer ? getPopupContainer : (el) => el, onVisibleChange: (isVisible) => {
                    setIsVisible(isVisible);
                }, visible: isVisible, overlayStyle: { zIndex: 1150 } }), splitDropdownButtonDsVersion === "1.0" ? (React.createElement(RightDropdownButton, { "aria-labelledby": id, ref: rightButtonRef, icon: isVisible ? React.createElement(ChevronUpOutlined, null) : React.createElement(ChevronDownOutlined, null), size: size, disabled: props.disabled, variant: variant, onClick: (e) => {
                    e.preventDefault();
                    setIsVisible((a) => {
                        return !a;
                    });
                }, isActivated: isVisible, className: props.disabled
                    ? RightDropdownButtonVariantDisabledStyleMap[variant]
                    : "", rightButtonHover: rightButtonHover, shouldStopPropagation: shouldStopPropagation })) : (React.createElement(RightDropdownButtonV2, { ref: rightButtonRef, "aria-labelledby": id, icon: isVisible ? React.createElement(ChevronUpOutlined, null) : React.createElement(ChevronDownOutlined, null), size: v2ButtonSize, disabled: props.disabled, variant: v2ButtonVariant, onClick: (e) => {
                    e.preventDefault();
                    setIsVisible((a) => {
                        return !a;
                    });
                }, isActivated: isVisible, rightButtonHover: rightButtonHover, type: v2ButtonType, shouldStopPropagation: shouldStopPropagation, shortcut: splitButtonShortcut }))))));
};
function Dropdown(props) {
    var _a, _b;
    const { visible = false } = props;
    const [isVisible, setIsVisible] = useState(visible);
    const [selectedItem, setSelectedItem] = useState((_a = props.initialSelectedItem) !== null && _a !== void 0 ? _a : {});
    const [showSelection, setShowSelection] = useState(false);
    const [selectionType, setSelectionType] = useState("tick");
    const buttonComponents = [
        "Button",
        "ButtonDisclosure",
        "IconButton",
        "IconDisclosure",
        "FilterLabelButton",
    ];
    useEffect(() => {
        var _a;
        setSelectedItem((_a = props.initialSelectedItem) !== null && _a !== void 0 ? _a : {});
    }, [props.initialSelectedItem]);
    useEffect(() => {
        setIsVisible(visible);
    }, [visible]);
    const _c = getDropdownDefaultProps(props), { children, onVisibleChange, getPopupContainer, overlay } = _c, rest = __rest(_c, ["children", "onVisibleChange", "getPopupContainer", "overlay"]);
    let updatedOverlay = overlay;
    if (typeof overlay === "object") {
        updatedOverlay = React.cloneElement(overlay, { isVisible: isVisible });
    }
    const triggerRef = useRef(null);
    const mergedTriggerRef = composeRefs(triggerRef, (_b = children) === null || _b === void 0 ? void 0 : _b.ref);
    const clonedChild = React.cloneElement(children, {
        ref: mergedTriggerRef,
    });
    const menuContextvalue = useMemo(() => ({
        selectedItem,
        setSelectedItem,
        showSelection,
        setShowSelection,
        isActivated: isVisible,
        setIsActivated: setIsVisible,
        selectionType,
        setSelectionType,
        triggerRef: mergedTriggerRef,
    }), [selectedItem, showSelection, isVisible, selectionType, mergedTriggerRef]);
    return (React.createElement(MenuContext.Provider, { value: menuContextvalue },
        React.createElement("div", { className: "flex", role: "none", onKeyDown: (e) => {
                if (e.key === "Escape") {
                    if (triggerRef.current) {
                        triggerRef.current.focus();
                    }
                    setIsVisible(false);
                    e.stopPropagation();
                }
            } },
            React.createElement(AntDropdown, Object.assign({}, rest, { overlay: updatedOverlay, getPopupContainer: getPopupContainer ? getPopupContainer : (el) => el, onVisibleChange: (isVisible) => {
                    setIsVisible(isVisible);
                    if (onVisibleChange)
                        onVisibleChange(isVisible);
                }, visible: isVisible }), React.cloneElement(clonedChild, _.includes(buttonComponents, clonedChild.type.displayName)
                ? {
                    isActivated: isVisible,
                    "aria-expanded": isVisible,
                    "aria-haspopup": "menu",
                }
                : {})))));
}
export { Dropdown, SplitButtonDropdown };
//# sourceMappingURL=Dropdown.js.map