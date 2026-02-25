import React, { useState, useRef, useEffect, isValidElement, } from "react";
import { ChevronLeftOutlined } from "@toddle-edu/ds-icons";
import { Dropdown, DropdownMenu } from "../../deprecated/Dropdown";
import { Tooltip } from "../../deprecated/Tooltip";
import cx from "classnames";
import _ from "lodash";
import { getTestId } from "../../Utils/commonHelpers";
import { HeaderContext, useHeaderContext, } from "../../deprecated/PageHeader/PageHeader";
import { ButtonDisclosure, IconButton } from "../../deprecated/Button";
export const LeftV2 = ({ isCentered = false, title, titleSuffix, subtitle, onBackClick, icon, dropdownMenuProps, dropdownProps, testId, titleWidth, children, }) => {
    var _a;
    const [showTitleTooltip, setTitleTooltip] = useState(false);
    const [showSubtitleTooltip, setSubtitleTooltip] = useState(false);
    const { triggerWidth } = dropdownMenuProps || {};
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
    const dropdownOverlay = (React.createElement(DropdownMenu, Object.assign({}, dropdownMenuProps, { onClick: (menuItem) => {
            (dropdownMenuProps === null || dropdownMenuProps === void 0 ? void 0 : dropdownMenuProps.onClick) && (dropdownMenuProps === null || dropdownMenuProps === void 0 ? void 0 : dropdownMenuProps.onClick(menuItem));
        }, testId: getTestId({ testId, appendText: "header" }), dsVersion: "2.0" })));
    const DropdownComponent = (React.createElement("div", { className: "flex items-center gap-0.5 truncate" },
        React.createElement("div", { className: "h-7 w-0.25 my-1 bg-[var(--border-secondary)] pointer-events-none" }),
        React.createElement(Dropdown, Object.assign({}, dropdownProps, { overlay: dropdownOverlay }),
            React.createElement(ButtonDisclosure, { variant: "neutral", type: "plain", size: "medium", style: { maxWidth: triggerWidth }, dsVersion: "2.0", testId: getTestId({ testId, appendText: "header-dropdown" }) }, (_a = _.find(dropdownMenuProps === null || dropdownMenuProps === void 0 ? void 0 : dropdownMenuProps.options, [
                "key",
                dropdownMenuProps === null || dropdownMenuProps === void 0 ? void 0 : dropdownMenuProps.value,
            ])) === null || _a === void 0 ? void 0 : _a.label))));
    const isDropdownPresent = dropdownProps || dropdownMenuProps;
    const childrenWrapperClasses = cx("flex-1", {
        "mr-3": isDropdownPresent,
    });
    const renderPrefixElement = () => {
        if (!isValidElement(icon))
            return;
        const prefixIcon = icon;
        const iconSize = (() => {
            if (prefixIcon.type.displayName === "Avatar") {
                return isCentered ? "large" : "medium";
            }
            return "small";
        })();
        const clonedIcon = React.cloneElement(prefixIcon, {
            size: iconSize,
        });
        return React.createElement("div", { className: "flex mr-2" }, clonedIcon);
    };
    return (React.createElement(React.Fragment, null,
        !isCentered && (React.createElement(React.Fragment, null,
            onBackClick && (React.createElement(IconButton, { dsVersion: "2.0", variant: "neutral", type: "plain", icon: React.createElement(ChevronLeftOutlined, null), size: "medium", "aria-label": "go back", onClick: onBackClick, className: "mr-2", testId: getTestId({ testId, appendText: "header-back" }) })),
            renderPrefixElement(),
            isValidElement(children) ? (React.createElement("div", { className: childrenWrapperClasses }, children)) : (React.createElement("div", { className: "truncate mr-2.5", style: { width: titleWidth } },
                React.createElement("div", { className: "flex items-center" },
                    React.createElement(Tooltip, { tooltip: title, visible: showTitleTooltip, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                        React.createElement("div", { dir: "auto", className: "text-primary text-heading-6 truncate", ref: titleRef }, title)),
                    titleSuffix &&
                        React.cloneElement(titleSuffix, {
                            className: "flex-shrink-0 ml-1",
                        })),
                subtitle && (React.createElement(Tooltip, { tooltip: subtitle, visible: showSubtitleTooltip, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                    React.createElement("div", { dir: "auto", className: "text-body-s text-secondary truncate", ref: subtitleRef }, subtitle))))),
            isDropdownPresent ? DropdownComponent : null)),
        isCentered && (React.createElement(React.Fragment, null,
            renderPrefixElement(),
            isValidElement(children) ? (children) : (React.createElement("div", { className: "truncate h-14" },
                React.createElement("div", { className: "flex items-center" },
                    React.createElement(Tooltip, { tooltip: title, visible: showTitleTooltip, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                        React.createElement("div", { dir: "auto", className: "text-primary text-heading-5 truncate", ref: titleRef }, title)),
                    titleSuffix &&
                        React.cloneElement(titleSuffix, {
                            className: "flex-shrink-0 ml-1",
                        })),
                subtitle && (React.createElement(Tooltip, { tooltip: subtitle, visible: showSubtitleTooltip, overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0" },
                    React.createElement("div", { dir: "auto", className: "text-body max-w-full w-fit text-secondary truncate", ref: subtitleRef }, subtitle)))))))));
};
LeftV2.displayName = "Left";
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
export const PageHeaderV2 = ({ children }) => {
    const childrenArray = React.Children.toArray(children);
    const updatedChildren = {};
    childrenArray.forEach((child) => {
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
        }
    });
    const isLeftChildrenPresent = (() => {
        const left = updatedChildren["Left"];
        if (!left || !left.props)
            return false;
        return !!left.props.children;
    })();
    const getContainerStyles = (position) => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        if (!updatedChildren["Middle"])
            return {
                minWidth: (_b = (_a = updatedChildren[position]) === null || _a === void 0 ? void 0 : _a.props) === null || _b === void 0 ? void 0 : _b.width,
                width: (_d = (_c = updatedChildren[position]) === null || _c === void 0 ? void 0 : _c.props) === null || _d === void 0 ? void 0 : _d.width,
            };
        else {
            const leftWidth = ((_f = (_e = updatedChildren["Left"]) === null || _e === void 0 ? void 0 : _e.props) === null || _f === void 0 ? void 0 : _f.width) || "";
            const rightWidth = ((_h = (_g = updatedChildren["Right"]) === null || _g === void 0 ? void 0 : _g.props) === null || _h === void 0 ? void 0 : _h.width) || "";
            let containerWidth = "30%";
            if (leftWidth && rightWidth) {
                containerWidth = leftWidth > rightWidth ? leftWidth : rightWidth;
            }
            else if (leftWidth || rightWidth) {
                containerWidth = leftWidth || rightWidth;
            }
            // If position is Left and it has children, do not apply min/max width
            if (isLeftChildrenPresent) {
                return {
                    flex: "1 1 0",
                };
            }
            return {
                minWidth: `calc(${containerWidth} - 48px)`,
                maxWidth: `calc(${containerWidth} - 48px)`,
            };
        }
    };
    const getMiddlePlaceholderStyles = () => {
        var _a;
        const middlePlaceHolderProps = (_a = updatedChildren["Middle"]) === null || _a === void 0 ? void 0 : _a.props;
        return middlePlaceHolderProps === null || middlePlaceHolderProps === void 0 ? void 0 : middlePlaceHolderProps.style;
    };
    const isCentered = updatedChildren["Left"].props.isCentered;
    const hasBackButton = updatedChildren["Left"].props.onBackClick;
    const paddingClasses = cx("pr-6", {
        "pl-3": hasBackButton,
        "pl-5": !hasBackButton,
    });
    const headerContainerClasses = cx("flex justify-between items-center bg-surface-primary-enabled", { "h-[76px] mx-8 gap-2 pl-2 pr-4": isCentered }, { "border-b border-secondary gap-12 h-13": !isCentered }, { [paddingClasses]: !isCentered });
    const defaultLeftComponentclasses = cx("flex justify-start items-center", {
        truncate: !isLeftChildrenPresent,
    });
    const pageHeaderCenteredClasses = cx("flex", {
        "self-end truncate": !isLeftChildrenPresent,
    });
    const rightContainerClasses = cx("flex items-center justify-end gap-2");
    const middleContainerClasses = cx("flex justify-center align-center h-full", updatedChildren["Middle"] && "flex-1");
    return (React.createElement(HeaderContext.Provider, { value: { isInsideHeader: true, dsVersion: "2.0" } },
        React.createElement("header", { "data-ds-version": "2.0", className: headerContainerClasses },
            React.createElement("div", { className: updatedChildren["Left"].props.isCentered == undefined ||
                    updatedChildren["Left"].props.isCentered == false
                    ? defaultLeftComponentclasses
                    : pageHeaderCenteredClasses, style: getContainerStyles("Left") }, updatedChildren["Left"]),
            updatedChildren["Middle"] && (React.createElement("div", { className: middleContainerClasses, style: getMiddlePlaceholderStyles() }, updatedChildren["Middle"])),
            React.createElement("div", { className: rightContainerClasses, style: getContainerStyles("Right") }, updatedChildren["Right"]))));
};
PageHeaderV2.Left = LeftV2;
PageHeaderV2.Middle = Middle;
PageHeaderV2.Right = Right;
//# sourceMappingURL=PageHeader.js.map