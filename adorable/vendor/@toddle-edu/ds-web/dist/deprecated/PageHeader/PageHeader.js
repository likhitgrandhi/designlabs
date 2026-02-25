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
import React, { useContext, useState, useRef, useEffect, } from "react";
import { CaretDownFilled, CaretUpFilled, ChevronLeftOutlined, } from "@toddle-edu/ds-icons";
import { IconButton } from "../Button/IconButton";
import { Dropdown, DropdownMenu, } from "../Dropdown";
import { Tooltip } from "../Tooltip";
import cx from "classnames";
import { getTestId } from "../../Utils/commonHelpers";
import { useDSContext } from "../../Utils/DSContext";
import { LeftV2, PageHeaderV2, } from "../../components/PageHeader";
export const HeaderContext = React.createContext({
    isInsideHeader: false,
    dsVersion: "1.0",
});
export const useHeaderContext = () => {
    const headerContext = useContext(HeaderContext);
    if (!headerContext.isInsideHeader) {
        throw new Error("PageHeader.Left, PageHeader.Middle, and PageHeader.Right components must be used within <PageHeader> component.");
    }
    return headerContext;
};
const LeftV1 = ({ title, titleSuffix, subtitle, onBackClick, icon, dropdownMenuProps, dropdownProps, testId, }) => {
    var _a;
    const [showTitleTooltip, setTitleTooltip] = useState(false);
    const [showSubtitleTooltip, setSubtitleTooltip] = useState(false);
    const [isDropdownVisible, setDropdownVisible] = useState(false);
    const titleContainerRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef();
    useEffect(() => {
        if (titleRef && titleRef.current) {
            const { scrollWidth, clientWidth } = titleRef === null || titleRef === void 0 ? void 0 : titleRef.current;
            setTitleTooltip(scrollWidth > clientWidth);
        }
        if (subtitleRef && subtitleRef.current) {
            const { scrollWidth, clientWidth } = subtitleRef === null || subtitleRef === void 0 ? void 0 : subtitleRef.current;
            setSubtitleTooltip(scrollWidth > clientWidth);
        }
    }, [title, subtitle]);
    useHeaderContext();
    const dropdownOverlay = (React.createElement(DropdownMenu, Object.assign({}, dropdownMenuProps, { onKeyDown: (e) => {
            setDropdownVisible((visible) => {
                var _a;
                if (e.key === "Escape") {
                    (_a = titleContainerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                    return !visible;
                }
                return visible;
            });
        }, onClick: (menuItem) => {
            setDropdownVisible(false);
            (dropdownMenuProps === null || dropdownMenuProps === void 0 ? void 0 : dropdownMenuProps.onClick) && (dropdownMenuProps === null || dropdownMenuProps === void 0 ? void 0 : dropdownMenuProps.onClick(menuItem));
        }, testId: getTestId({ testId, appendText: "header" }) })));
    /*
      creating a wrapper element to avoid unnecessary sonarqube warnings due to
      non-native interactive elements
    */
    const DropdownTriggerWrapperElement = "div";
    const DropdownComponent = (React.createElement(Dropdown, Object.assign({}, dropdownProps, { overlay: dropdownOverlay, visible: isDropdownVisible, onVisibleChange: (visible) => {
            setDropdownVisible(visible);
            (dropdownProps === null || dropdownProps === void 0 ? void 0 : dropdownProps.onVisibleChange) &&
                (dropdownProps === null || dropdownProps === void 0 ? void 0 : dropdownProps.onVisibleChange(visible));
        }, align: { offset: [-4, (_a = subtitleRef === null || subtitleRef === void 0 ? void 0 : subtitleRef.current) === null || _a === void 0 ? void 0 : _a.clientHeight] } }),
        React.createElement(DropdownTriggerWrapperElement, { ref: titleContainerRef, className: "flex items-center w-full gap-1 group cursor-pointer focus-visible:outline-interactiveTwoDefault ", onKeyDown: (e) => {
                setDropdownVisible((visible) => {
                    if (e.key === "Enter" || e.key === " ") {
                        return !visible;
                    }
                    return visible;
                });
            }, tabIndex: 0 },
            React.createElement(Tooltip, { tooltip: title, visible: showTitleTooltip, overlayInnerStyle: { maxWidth: "320px" } },
                React.createElement("div", { className: cx("heading-5 max-w-full truncate group-hover:underline group-focus-visible:underline", { underline: isDropdownVisible }), dir: "auto", "data-test-id": getTestId({
                        testId,
                        appendText: "header-dropdown-button",
                    }), ref: titleRef }, title)),
            React.createElement("span", { className: "flex" },
                isDropdownVisible ? (React.createElement(CaretUpFilled, null)) : (React.createElement(CaretDownFilled, { className: "!text-iconSubtle group-focus-visible:!text-textDefault group-hover:!text-textDefault" })),
                !!titleSuffix &&
                    React.cloneElement(titleSuffix, {
                        className: "flex-shrink-0 ml-1",
                    })))));
    return (React.createElement(React.Fragment, null,
        onBackClick && (React.createElement(IconButton, { icon: React.createElement(ChevronLeftOutlined, null), variant: "plain", size: "medium", onClick: onBackClick, "aria-label": "go back", className: "mr-0.5", testId: getTestId({ testId, appendText: "header-back" }) })),
        React.createElement("div", { className: "flex mr-2" }, icon && React.cloneElement(icon, { size: "medium" })),
        React.createElement("div", { className: "truncate" },
            dropdownProps || dropdownMenuProps ? (DropdownComponent) : (React.createElement("div", { className: "flex items-center" },
                React.createElement(Tooltip, { tooltip: title, visible: showTitleTooltip, overlayInnerStyle: { maxWidth: "320px" } },
                    React.createElement("div", { dir: "auto", className: "text-textDefault heading-5 truncate", ref: titleRef }, title)),
                titleSuffix &&
                    React.cloneElement(titleSuffix, {
                        className: "flex-shrink-0 ml-1",
                    }))),
            React.createElement(Tooltip, { tooltip: subtitle, visible: showSubtitleTooltip, overlayInnerStyle: { maxWidth: "320px" } },
                React.createElement("div", { dir: "auto", className: "text-subtitle-3 max-w-full w-fit text-textSubtle truncate", ref: subtitleRef }, subtitle)))));
};
const Left = (_a) => {
    var rest = __rest(_a, []);
    const { dsVersion: contextDsVersion } = useDSContext();
    const context = useHeaderContext();
    const { dsVersion } = context;
    if (contextDsVersion === "2.0")
        return React.createElement(LeftV2, Object.assign({}, rest));
    return dsVersion === "2.0" ? React.createElement(LeftV2, Object.assign({}, rest)) : React.createElement(LeftV1, Object.assign({}, rest));
};
Left.displayName = "Left";
const Middle = ({ children }) => {
    useHeaderContext();
    return children;
};
Middle.displayName = "Middle";
const Right = ({ children }) => {
    useHeaderContext();
    return children;
};
Right.displayName = "Right";
const PageHeader = ({ children }) => {
    const childrenArray = React.Children.toArray(children);
    const updatedChildren = {};
    childrenArray.forEach((child) => {
        var _a;
        if (React.isValidElement(child)) {
            const type = child.type;
            const name = type.displayName;
            if (name === "Left" || name === "Middle" || name === "Right") {
                if (updatedChildren[name])
                    throw Error(`Bad Usage:PageHeader.${name} can only be passed once`);
                else
                    updatedChildren[name] = child;
            }
            else {
                throw new Error("This component only accepts  PageHeader.Left,  PageHeader.Middle, and  PageHeader.Right subcomponents.");
            }
            if (name === "Left" && ((_a = child.props) === null || _a === void 0 ? void 0 : _a.children)) {
                throw new Error(" PageHeader.Left component does not accept children.");
            }
        }
    });
    const getContainerWidth = (position) => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        if (!updatedChildren["Middle"])
            return {
                minWidth: (_b = (_a = updatedChildren[position]) === null || _a === void 0 ? void 0 : _a.props) === null || _b === void 0 ? void 0 : _b.width,
                width: (_d = (_c = updatedChildren[position]) === null || _c === void 0 ? void 0 : _c.props) === null || _d === void 0 ? void 0 : _d.width,
            };
        else {
            const leftWidth = ((_f = (_e = updatedChildren["Left"]) === null || _e === void 0 ? void 0 : _e.props) === null || _f === void 0 ? void 0 : _f.width) || "";
            const rightWidth = ((_h = (_g = updatedChildren["Right"]) === null || _g === void 0 ? void 0 : _g.props) === null || _h === void 0 ? void 0 : _h.width) || "";
            let containerWidth = "25%";
            if (leftWidth && rightWidth) {
                containerWidth = leftWidth > rightWidth ? leftWidth : rightWidth;
            }
            else if (leftWidth || rightWidth) {
                containerWidth = leftWidth || rightWidth;
            }
            return { minWidth: containerWidth, maxWidth: containerWidth };
        }
    };
    const getMiddlePlaceholderStyles = () => {
        var _a;
        const middlePlaceHolderProps = (_a = updatedChildren["Middle"]) === null || _a === void 0 ? void 0 : _a.props;
        return middlePlaceHolderProps === null || middlePlaceHolderProps === void 0 ? void 0 : middlePlaceHolderProps.style;
    };
    const headerContainerClasses = cx("flex justify-between items-center gap-2 h-16 border-b border-borderSubtle", updatedChildren["Left"].props.onBackClick ? "pl-2 pr-4" : "px-6");
    return (React.createElement(HeaderContext.Provider, { value: { isInsideHeader: true } },
        React.createElement("header", { "data-ds-version": "1.0", className: headerContainerClasses },
            React.createElement("div", { className: "flex justify-start items-center truncate", style: getContainerWidth("Left") }, updatedChildren["Left"]),
            updatedChildren["Middle"] && (React.createElement("div", { className: "flex justify-center align-center h-full w-full ", style: getMiddlePlaceholderStyles() }, updatedChildren["Middle"])),
            React.createElement("div", { className: "flex items-center justify-end gap-2", style: getContainerWidth("Right") }, updatedChildren["Right"]))));
};
export const PageHeaderSelector = (props) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    if (finalDsVersion === "2.0") {
        return React.createElement(PageHeaderV2, Object.assign({}, rest));
    }
    return React.createElement(PageHeader, Object.assign({}, rest));
};
PageHeaderSelector.Left = Left;
PageHeaderSelector.Middle = Middle;
PageHeaderSelector.Right = Right;
export { PageHeaderSelector as PageHeader };
//# sourceMappingURL=PageHeader.js.map