import React, { useState, useEffect } from "react";
import cx from "classnames";
import { IndividualAvatarIconV2, GroupAvatarIconV2, IconAvatar, } from "./AvatarIcons";
import { getNumberFromString } from "../../Utils/commonHelpers";
import { useDSContext } from "../../Utils/DSContext";
const AcronymAvatarClassColorMapping = {
    violet: "bg-decorative-background-subtle-violet text-decorative-foreground-subtle-violet",
    blue: "bg-decorative-background-subtle-blue text-decorative-foreground-subtle-blue",
    yellow: "bg-decorative-background-subtle-yellow text-decorative-foreground-subtle-yellow",
    pink: "bg-decorative-background-subtle-pink text-decorative-foreground-subtle-pink",
    teal: "bg-decorative-background-subtle-teal text-decorative-foreground-subtle-teal",
    purple: "bg-decorative-background-subtle-purple text-decorative-foreground-subtle-purple",
    green: "bg-decorative-background-subtle-green text-decorative-foreground-subtle-green",
    orange: "bg-decorative-background-subtle-orange text-decorative-foreground-subtle-orange",
    red: "bg-decorative-background-subtle-red text-decorative-foreground-subtle-red",
    neutral: "bg-decorative-background-subtle-neutral text-secondary",
};
const AvatarClassColorMapping = {
    violet: "bg-decorative-background-subtle-violet",
    blue: "bg-decorative-background-subtle-blue",
    yellow: "bg-decorative-background-subtle-yellow",
    pink: "bg-decorative-background-subtle-pink",
    teal: "bg-decorative-background-subtle-teal",
    purple: "bg-decorative-background-subtle-purple",
    green: "bg-decorative-background-subtle-green",
    orange: "bg-decorative-background-subtle-orange",
    red: "bg-decorative-background-subtle-red",
    neutral: "bg-decorative-background-subtle-neutral",
};
const SvgColorMapping = {
    violet: "text-decorative-foreground-subtle-violet",
    blue: "text-decorative-foreground-subtle-blue",
    yellow: "text-decorative-foreground-subtle-yellow",
    pink: "text-decorative-foreground-subtle-pink",
    teal: "text-decorative-foreground-subtle-teal",
    purple: "text-decorative-foreground-subtle-purple",
    green: "text-decorative-foreground-subtle-green",
    orange: "text-decorative-foreground-subtle-orange",
    red: "text-decorative-foreground-subtle-red",
};
const AcronymClassColorMapping = Object.assign(Object.assign({}, SvgColorMapping), { neutral: "text-secondary" });
const IconClassColorMapping = Object.assign(Object.assign({}, SvgColorMapping), { neutral: "icon-secondary" });
export const SizeClassMappingV2 = {
    "x-large": "w-14 h-14",
    large: "w-11 h-11",
    medium: "w-9 h-9",
    small: "w-7 h-7",
    "x-small": "w-6 h-6",
    "xx-small": "w-5 h-5",
    "xxx-small": "w-4 h-4",
};
const SquareBorderRadiusMapping = {
    "x-large": "rounded-2.5",
    large: "rounded-2",
    medium: "rounded-2",
    small: "rounded-1.5",
    "x-small": "rounded-1",
    "xx-small": "rounded-1",
    "xxx-small": "rounded-0.5",
};
const disabledAvatarStyles = {
    svg: "text-disabled",
    iconSvg: "icon-disabled",
    image: "bg-surface-primary-overlay", // image
};
const SizeFontSizeStyleMapping = {
    "x-large": { fontSize: "24.5px" },
    large: { fontSize: "19.25px" },
    medium: { fontSize: "15.75px" },
    small: { fontSize: "12.25px" },
    "x-small": { fontSize: "10.5px" },
    "xx-small": { fontSize: "8.752px" },
    "xxx-small": { fontSize: "7px" },
};
const IconAvatarPaddingMap = {
    "x-large": "p-3",
    large: "p-3",
    medium: "p-2",
    small: "p-1.5",
    "x-small": "p-1.5",
    "xx-small": "p-1",
    "xxx-small": "p-1",
};
// right now updating xx-small size for icon avatar as for the usecase in sidenavigation, in future all the icon avatar size will be updated
const IconSizeClassMapping = {
    "x-large": "w-11 h-11",
    large: "w-11 h-11",
    medium: "w-9 h-9",
    small: "w-7 h-7",
    "x-small": "w-6 h-6",
    "xx-small": "w-5 h-5",
    "xxx-small": "w-4 h-4",
};
const avatarColorsArr = [
    "violet",
    "blue",
    "yellow",
    "pink",
    "teal",
    "purple",
    "green",
    "orange",
    "red",
    "neutral",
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
        return firstInitial.toUpperCase();
    const lastInitial = lastName.charAt(0);
    return `${firstInitial.toUpperCase()}${lastInitial}`;
};
export const AvatarV2 = (props) => {
    const { theme = "light", shape = "circle", size = "small", color, iconType, icon, className, name, src, children, id = "", useSingleInitial = false, showSpecialCharacters = false, disabled = false, "aria-label": ariaLabel, "aria-hidden": ariaHidden = true, } = props;
    const { isChina } = useDSContext();
    const isValidColor = color && avatarColorsArr.includes(color);
    const avatarColor = isValidColor
        ? color // note : null assertion added due to build issue
        : avatarColorsArr[getNumberFromString(id) % avatarColorsArr.length];
    const showIcon = Boolean(iconType);
    const [isBrokenUrl, setIsBrokenUrl] = useState(false);
    useEffect(() => {
        setIsBrokenUrl(false);
    }, [src]);
    const borderRadiusClass = shape === "square" ? SquareBorderRadiusMapping[size] : "rounded-full";
    const getIcon = () => {
        const iconForegroundClasses = (() => {
            if (disabled) {
                return iconType === "icon"
                    ? disabledAvatarStyles["iconSvg"]
                    : disabledAvatarStyles["svg"];
            }
            return iconType === "icon"
                ? IconClassColorMapping[avatarColor]
                : AcronymClassColorMapping[avatarColor];
        })();
        const iconClasses = cx("fill-current", {
            "w-full": iconType !== "icon",
        }, iconForegroundClasses);
        switch (iconType) {
            case "group":
                return React.createElement(GroupAvatarIconV2, { className: iconClasses, size: size });
            case "individual":
                return React.createElement(IndividualAvatarIconV2, { className: iconClasses, size: size });
            case "icon":
                return (icon && React.createElement(IconAvatar, { className: iconClasses, size: size, icon: icon }));
            default:
                return null;
        }
    };
    const onBrokenUrl = () => {
        setIsBrokenUrl(true);
    };
    const avatarCommonClass = cx(iconType === "icon" ? IconSizeClassMapping[size] : SizeClassMappingV2[size], borderRadiusClass, className);
    const avatarImageClass = cx("object-cover", avatarCommonClass);
    const getAvatarClasses = () => {
        if (disabled) {
            const disabledAvatarClasses = cx("bg-decorative-background-subtle-neutral", iconType === "icon"
                ? disabledAvatarStyles["iconSvg"]
                : disabledAvatarStyles["svg"]);
            return disabledAvatarClasses;
        }
        const iconAvatarClasses = cx(IconAvatarPaddingMap[size], AvatarClassColorMapping[avatarColor]);
        if (iconType === "icon") {
            return iconAvatarClasses;
        }
        return AcronymAvatarClassColorMapping[avatarColor];
    };
    const avatarClasses = cx("notranslate inline-flex items-center justify-center select-none capitalize leading-normal", "font-demibold", getAvatarClasses(), avatarCommonClass, theme === "dark" ? "dark" : "light");
    const avatarImageOverlayClass = cx("absolute inset-0", borderRadiusClass, disabledAvatarStyles.image);
    const imageContainerClass = "relative inline-flex overflow-hidden";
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
    return (React.createElement(React.Fragment, null, showImage ? (React.createElement("span", { className: imageContainerClass },
        React.createElement("img", { src: imageSrc, alt: name, className: avatarImageClass, onError: onBrokenUrl, "aria-hidden": ariaHidden, "aria-label": getImageAriaLabel(), "data-ds-version": "2.0" }),
        disabled && React.createElement("span", { className: avatarImageOverlayClass }))) : (React.createElement("span", { "aria-label": getAvatarAriaLabel(), "data-ds-version": "2.0", style: SizeFontSizeStyleMapping[size], className: avatarClasses, "aria-hidden": ariaHidden }, children !== null && children !== void 0 ? children : (showIcon
        ? getIcon()
        : getInitials(name, useSingleInitial, showSpecialCharacters))))));
};
AvatarV2.displayName = "AvatarV2";
//# sourceMappingURL=Avatar.js.map