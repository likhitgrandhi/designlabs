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
import React, { useEffect, useRef } from "react";
import cx from "classnames";
import { IconButton } from "../Button/IconButton";
import { CloseOutlined } from "@toddle-edu/ds-icons";
import { Tooltip } from "../Tooltip";
import { getTestId, splitLegacyProps } from "../../Utils/commonHelpers";
import { TagV2 } from "../../components/Tag";
import { useDSContext } from "../../Utils/DSContext";
const TagColorStyleMap = {
    neutral: "bg-surfaceDefault text-textDefault",
    teal: "bg-decorativeSurfaceFiveL text-decorativeSurfaceFiveD",
    blue: "bg-decorativeSurfaceOneL text-decorativeSurfaceOneD",
    violet: "bg-decorativeSurfaceTwoL text-decorativeSurfaceTwoD",
    yellow: "bg-decorativeSurfaceThreeL text-decorativeSurfaceThreeD",
    pink: "bg-decorativeSurfaceFourL text-decorativeSurfaceFourD",
};
const TagSizeStyleMap = {
    small: "text-body-1 py-1 px-2 line-height-24",
    "x-small": "text-body-2 py-0.5 px-1.5 line-height-20",
    "xx-small": "text-body-3 py-0.5 px-1 line-height-16",
};
const IconButtonSizeMap = {
    small: "x-small",
    "x-small": "xx-small",
    "xx-small": "xxx-small",
};
const Tag = (props) => {
    const { size = "x-small", color = "neutral", children, prefix, onClose, shouldTruncate = true, testId, onMouseEnter, onMouseLeave, onFocus, "aria-label": ariaLabel, "aria-describedby": ariaDescribedby, "aria-labelledby": ariaLabelledby, } = props;
    const childrenRef = useRef(null);
    let [showTooltipOnChildren, setShowTooltipOnChildren] = React.useState(false);
    const containerClass = cx("rounded-1 flex w-max max-w-full items-start", TagSizeStyleMap[size], TagColorStyleMap[color], { truncate: shouldTruncate }, size === "small" ? "gap-1.5" : "gap-1");
    useEffect(() => {
        if (childrenRef && childrenRef.current) {
            const childrenElement = childrenRef === null || childrenRef === void 0 ? void 0 : childrenRef.current;
            if (childrenElement.scrollWidth > (childrenElement === null || childrenElement === void 0 ? void 0 : childrenElement.offsetWidth)) {
                setShowTooltipOnChildren(true);
            }
        }
    }, [children]);
    const getAriaLabel = () => {
        if (ariaLabel)
            return ariaLabel;
        if (typeof children === "string")
            return children;
        return undefined;
    };
    // This has been done t avoid sonarqube issues related to non-interactive elements
    const WrapperElement = "span";
    return (React.createElement(WrapperElement, { "data-ds-version": "1.0", className: containerClass, onMouseEnter: onMouseEnter, onMouseLeave: onMouseLeave, onFocus: onFocus, "aria-label": getAriaLabel(), "aria-describedby": ariaDescribedby, "aria-labelledby": ariaLabelledby, "data-test-id": getTestId({ testId, appendText: "tag" }), tabIndex: -1 },
        prefix &&
            React.cloneElement(prefix, {
                className: cx("shrink-0", prefix.type.displayName !== "Avatar"
                    ? TagColorStyleMap[color].split(" ")[1]
                    : ""),
                color: color,
                size: IconButtonSizeMap[size],
            }),
        React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, tooltip: React.createElement("span", { className: "whitespace-normal" }, children), visible: showTooltipOnChildren },
            React.createElement("span", { dir: "auto", className: shouldTruncate ? "truncate" : "", style: { wordBreak: "break-word" }, ref: childrenRef }, children)),
        onClose && (React.createElement(IconButton, { icon: React.createElement(CloseOutlined, { variant: "subtle" }), size: IconButtonSizeMap[size], variant: "plain", "aria-label": "Close tag", onClick: onClose, testId: getTestId({ testId, appendText: "tag-close" }) }))));
};
const TagSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(TagV2, Object.assign({}, propsWithoutLegacy));
    }
    return React.createElement(Tag, Object.assign({}, propsWithoutLegacy, legacyProps));
};
export { TagSelector as Tag };
//# sourceMappingURL=Tag.js.map