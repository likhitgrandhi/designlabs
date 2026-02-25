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
import React, { useState, useEffect } from "react";
import cx from "classnames";
import { IndividualAvatarCircleIcon, IndividualAvatarSquareIcon, GroupAvatarIcon, } from "./AvatarIcons";
import { getNumberFromString, splitLegacyProps, } from "../../Utils/commonHelpers";
import { AvatarV2 } from "../../components/Avatar";
import { useDSContext } from "../../Utils/DSContext";
const ShadeClassColorMapping = {
    dark: {
        neutral: "bg-neutral400 text-textOn",
        violet: "bg-interactiveThreeHover text-textOn",
        blue: "bg-interactiveTwoDefault text-textOn",
        yellow: "bg-yellow400 text-textOn",
        pink: "bg-pink300 text-textOn",
        teal: "bg-teal300 text-textOn",
    },
    light: {
        neutral: "bg-neutral700 text-neutral300",
        violet: "bg-violet900 text-interactiveThreeHover",
        blue: "bg-blue900 text-interactiveTwoHover",
        yellow: "bg-yellow900 text-yellow300",
        pink: "bg-pink900 text-pink300",
        teal: "bg-teal900 text-teal300",
    },
};
export const SizeClassMapping = {
    "x-large": "w-14 h-14",
    medium: "w-10 h-10",
    small: "w-8 h-8",
    "x-small": "w-6 h-6",
    "xx-small": "w-5 h-5",
    "xxx-small": "w-4 h-4",
};
const SquareBorderRadiusMapping = {
    "x-large": "rounded-2.5",
    medium: "rounded-2",
    small: "rounded-1.5",
    "x-small": "rounded-1",
    "xx-small": "rounded-1",
    "xxx-small": "rounded-0.5",
};
const SvgColorMapping = {
    neutral: "text-textDisabled",
    violet: "text-violet600",
    blue: "text-blue600",
    yellow: "text-yellow600",
    pink: "text-pink500",
    teal: "text-decorativeSurfaceFive",
};
const SizeFontSizeStyleMapping = {
    "x-large": { fontSize: "22px" },
    medium: { fontSize: "16px" },
    small: { fontSize: "12px" },
    "x-small": { fontSize: "10px" },
    "xx-small": { fontSize: "8px" },
    "xxx-small": { fontSize: "7px" },
};
const avatarColorsArr = [
    "neutral",
    "violet",
    "blue",
    "yellow",
    "pink",
    "teal",
];
const getInitials = (value, useSingleInitial = false, showSpecialCharacters = false) => {
    if (!value)
        return "";
    const [firstName = "", lastName = ""] = (() => {
        const splitValue = value.trim().split(/\s+/);
        if (showSpecialCharacters) {
            return splitValue;
        }
        return splitValue
            .map((word) => word.replace(/[^\p{L}\p{N}]/gu, ""))
            .filter((word) => word !== "");
    })();
    const firstInitial = firstName.charAt(0);
    if (useSingleInitial)
        return firstInitial;
    const lastInitial = lastName.charAt(0);
    return `${firstInitial}${lastInitial}`;
};
const Avatar = (props) => {
    const { shade = "dark", shape = "circle", size = "small", color, iconType, className, name, src, children, id = "", useSingleInitial = false, showSpecialCharacters = false, "aria-label": ariaLabel, "aria-hidden": ariaHidden = true, } = props;
    const { isChina } = useDSContext();
    const avatarColor = color !== null && color !== void 0 ? color : avatarColorsArr[getNumberFromString(id) % avatarColorsArr.length];
    const showIcon = Boolean(iconType);
    const [isBrokenUrl, setIsBrokenUrl] = useState(false);
    useEffect(() => {
        setIsBrokenUrl(false);
    }, [src]);
    const getIcon = () => {
        const iconClasses = cx("fill-current w-full", SvgColorMapping[avatarColor]);
        switch (iconType) {
            case "group":
                return React.createElement(GroupAvatarIcon, { className: iconClasses });
            case "individual":
                return shape === "circle" ? (React.createElement(IndividualAvatarCircleIcon, { className: iconClasses, size: size })) : (React.createElement(IndividualAvatarSquareIcon, { className: iconClasses, size: size }));
            default:
                return null;
        }
    };
    const onBrokenUrl = () => {
        setIsBrokenUrl(true);
    };
    const avatarImageClass = cx("object-cover", SizeClassMapping[size], shape === "square" ? SquareBorderRadiusMapping[size] : "rounded-full", className);
    const avatarClasses = cx("notranslate inline-flex items-center justify-center select-none capitalize leading-normal", "font-demibold", ShadeClassColorMapping[shade][avatarColor], avatarImageClass);
    const imageSrc = (() => {
        const topLevelDomain = isChina ? "cn" : "com";
        return `https://cloud.toddleapp.${topLevelDomain}/thumber/fit-in/256x256/${src}`;
    })();
    const showImage = src && !isBrokenUrl;
    const getImageAriaLabel = () => {
        if (!showImage)
            return undefined;
        if (ariaLabel)
            return ariaLabel;
        return name !== null && name !== void 0 ? name : undefined;
    };
    const getAvatarAriaLabel = () => {
        if (ariaLabel)
            return ariaLabel;
        if (children || showIcon)
            return undefined;
        return name !== null && name !== void 0 ? name : undefined;
    };
    return (React.createElement(React.Fragment, null, showImage ? (React.createElement("img", { "data-ds-version": "1.0", src: imageSrc, alt: name, className: avatarImageClass, onError: onBrokenUrl, "aria-hidden": ariaHidden, "aria-label": getImageAriaLabel() })) : (React.createElement("span", { "data-ds-version": "1.0", style: SizeFontSizeStyleMapping[size], className: avatarClasses, "aria-label": getAvatarAriaLabel(), "aria-hidden": ariaHidden }, children
        ? children
        : showIcon
            ? getIcon()
            : getInitials(name, useSingleInitial, showSpecialCharacters)))));
};
const AvatarSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(AvatarV2, Object.assign({}, propsWithoutLegacy));
    }
    return React.createElement(Avatar, Object.assign({}, propsWithoutLegacy, legacyProps));
};
Avatar.displayName = "Avatar";
AvatarSelector.displayName = "Avatar";
export { AvatarSelector as Avatar };
//# sourceMappingURL=Avatar.js.map