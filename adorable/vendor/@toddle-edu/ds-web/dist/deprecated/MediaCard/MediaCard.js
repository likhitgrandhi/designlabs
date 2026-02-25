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
import React, { useEffect, useRef, useState } from "react";
import cx from "classnames";
import { formatBytes, getThumbnailIcon, getFileType, getThumbUrl, } from "../../Utils/attachmentHelpers";
import useDimensions from "../../hooks/useDimensions";
import { detectTouchDevice, getTestId, htmlToText, noop, splitLegacyProps, } from "../../Utils/commonHelpers";
import { ProgressIndicator } from "../../components/ProgressIndicator";
import { Tooltip } from "../Tooltip";
import { MediaCardV2 } from "../../components/MediaCard";
import { useDSContext } from "../../Utils/DSContext";
import useMouseFocusDetection from "../../hooks/useMouseFocusDetection";
import { MEDIA_CARD_DATA_ACCESSIBILITY_ID } from "../../components/MediaCard/utils";
const WrapperElement = "div";
const BottomComponent = (props) => {
    const { bottomElement } = props;
    return React.createElement("div", { className: "mt-2" }, bottomElement);
};
const mediaCardBackgroundStyles = (props, isMouseFocus) => {
    const { isActivated = false, onClick, onDoubleClick } = props;
    const onClickOrDoubleClick = onClick || onDoubleClick;
    return cx(isActivated
        ? "bg-decorativeSurfaceOneL border-borderSelected"
        : "border-surfaceSubtle bg-surfaceSubtle", {
        "hover:bg-surfaceSubtleHover hover:border-surfaceSubtleHover cursor-pointer": onClickOrDoubleClick && !isActivated,
        "focus:outline-none focus-visible:ring-1 focus-visible:ring-interactiveTwoDefault focus-visible:border-interactiveTwoDefault": onClickOrDoubleClick && !isActivated && !isMouseFocus,
    });
};
const SmallCard = (props) => {
    const { name, type, mimeType, icon, options, bottomElement, onClick, onDoubleClick = noop, onKeyDown = noop, showActionsOnHover = false, actionsDropdownVisibility = false, testId, className, hideThumbnail = false, "aria-label": ariaLabel, role, tabIndex, } = props;
    const isMouseFocus = useMouseFocusDetection();
    const fileType = getFileType(type !== null && type !== void 0 ? type : "", mimeType);
    const thumbnailIcon = getThumbnailIcon(fileType, mimeType);
    const isTouchScreen = detectTouchDevice();
    const smallCardTitleRef = useRef(null);
    const [showTooltip, setShowTooltip] = React.useState(false);
    useEffect(() => {
        if (smallCardTitleRef && smallCardTitleRef.current) {
            const { clientHeight, scrollHeight } = smallCardTitleRef.current;
            setShowTooltip(scrollHeight > clientHeight);
        }
    }, [name]);
    const containerClass = cx("flex items-center group/card justify-center p-2", "rounded-1 border", mediaCardBackgroundStyles(props, isMouseFocus), className);
    const titleContainerClasses = cx("grow", !hideThumbnail && "ml-2");
    const showActionsOnVisibilityOrHover = actionsDropdownVisibility || !showActionsOnHover;
    const actionsContainerClass = cx("flex shrink-0", showActionsOnVisibilityOrHover || isTouchScreen
        ? "opacity-100"
        : "opacity-0 w-[1px]", !showActionsOnVisibilityOrHover &&
        "group-hover/card:opacity-100 group-hover/card:w-fit", !showActionsOnVisibilityOrHover &&
        !isMouseFocus &&
        "group-focus-visible/card:opacity-100 group-focus-within/card:opacity-100 group-focus-visible/card:w-fit group-focus-within/card:w-fit");
    const getAriaLabel = () => {
        if (ariaLabel)
            return ariaLabel;
        return "Media card";
    };
    const getRole = () => {
        if (role)
            return role;
        return undefined;
    };
    const getTabIndex = () => {
        if (onClick && !tabIndex)
            return 0;
        return tabIndex;
    };
    return (React.createElement(React.Fragment, null,
        React.createElement(WrapperElement, { "data-ds-version": "1.0", "data-accessibility-id": MEDIA_CARD_DATA_ACCESSIBILITY_ID, className: containerClass, onClick: onClick, onDoubleClick: onDoubleClick, onKeyDown: onKeyDown, "data-test-id": getTestId({ testId, appendText: "mediacard" }), "aria-label": getAriaLabel(), tabIndex: getTabIndex(), role: getRole() },
            !hideThumbnail && (React.createElement("div", { className: "flex" }, React.cloneElement(icon ? icon : thumbnailIcon, {
                size: "xxx-small",
            }))),
            React.createElement("div", { className: titleContainerClasses },
                React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "280px" }, placement: "bottom", tooltip: htmlToText(name), visible: showTooltip },
                    React.createElement("div", { dir: "auto", ref: smallCardTitleRef, className: "text-body-2 max-w-full w-fit media-card-text" }, htmlToText(name)))),
            options && React.createElement("div", { className: actionsContainerClass }, options)),
        bottomElement && React.createElement(BottomComponent, { bottomElement: bottomElement })));
};
const MediumCard = (props) => {
    const { name, type, size = 0, thumbUrl, icon, subtext = "", options, mimeType, pageCount, showActionsOnHover = false, actionsDropdownVisibility = false, progress, showSubtext = true, titleSuffix, subtitleSuffix, testId, hideThumbnail = false, } = props;
    const isMouseFocus = useMouseFocusDetection();
    const cardTitleRef = useRef(null);
    const cardSubtitleRef = useRef(null);
    const [showTitleTooltip, setShowTitleTooltip] = React.useState(false);
    const [showSubtitleTooltip, setShowSubtitleTooltip] = React.useState(false);
    const [isBrokenUrl, setIsBrokenUrl] = useState(false);
    useEffect(() => {
        if (cardTitleRef && cardTitleRef.current) {
            const { clientHeight, scrollHeight } = cardTitleRef.current;
            setShowTitleTooltip(scrollHeight > clientHeight);
        }
    }, [name]);
    useEffect(() => {
        if (cardSubtitleRef && cardSubtitleRef.current) {
            const { clientHeight, scrollHeight } = cardSubtitleRef.current;
            setShowSubtitleTooltip(scrollHeight > clientHeight);
        }
    }, [subtext]);
    const fileType = getFileType(type !== null && type !== void 0 ? type : "", mimeType);
    const thumbnailIcon = getThumbnailIcon(fileType, mimeType);
    const isTouchScreen = detectTouchDevice();
    const showActionsOnVisibilityOrHover = actionsDropdownVisibility || !showActionsOnHover;
    const actionsContainerClass = cx("flex shrink-0", showActionsOnVisibilityOrHover || isTouchScreen
        ? "opacity-100"
        : "opacity-0 w-[1px]", !showActionsOnVisibilityOrHover &&
        "group-hover/card:opacity-100 group-hover/card:w-fit", !showActionsOnVisibilityOrHover &&
        !isMouseFocus &&
        "group-focus-visible/card:opacity-100 group-focus-within/card:opacity-100 group-focus-visible/card:w-fit group-focus-within/card:w-fit");
    const thumbnailClass = cx("flex h-10 w-10 rounded-2 object-cover");
    const titleContainerClasses = cx("grow", !hideThumbnail && "ml-3");
    const cardTitleClass = cx("text-body-2", "media-card-text");
    const cardSubtitleClass = cx("text-body-3 text-textSubtle", "media-card-text");
    const showPreviewLoader = progress !== undefined && progress >= 0 && progress < 100;
    const formattedSubtext = subtext !== "" ? (subtext) : type === "WORKBOOK" ? (pageCount) : (React.createElement(React.Fragment, null,
        fileType,
        size > 0 && ` (${formatBytes(size, 1)})`));
    const renderThumbnail = () => {
        if (hideThumbnail)
            return null;
        return thumbUrl && !isBrokenUrl ? (React.createElement("img", { "aria-hidden": true, src: thumbUrl, alt: htmlToText(name), className: thumbnailClass, onError: () => setIsBrokenUrl(true) })) : (React.createElement("div", { className: "flex shrink-0 items-center justify-center h-10 w-10 rounded-2 bg-surfaceWhite" }, React.cloneElement(icon ? icon : thumbnailIcon, {
            size: "xx-small",
        })));
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "relative shrink-0" },
            renderThumbnail(),
            showPreviewLoader && (React.createElement("span", { className: "absolute inset-0 rounded-2 bg-surfaceDark/75" })),
            showPreviewLoader && (React.createElement("span", { className: "absolute inset-2" },
                React.createElement(ProgressIndicator, { variant: "preview-loader", progress: progress, "aria-label": "Loading preview" })))),
        React.createElement("div", { className: titleContainerClasses },
            React.createElement("div", { className: "flex items-center" },
                React.createElement(Tooltip, { tooltip: htmlToText(name), visible: showTitleTooltip, overlayInnerStyle: { maxWidth: "280px" } },
                    React.createElement("div", { dir: "auto", className: cardTitleClass, ref: cardTitleRef }, htmlToText(name))),
                titleSuffix && React.createElement("div", { className: "flex ml-2" }, titleSuffix)),
            showSubtext && (React.createElement("div", { className: "flex items-center mt-1.5" },
                React.createElement(Tooltip, { tooltip: formattedSubtext, visible: showSubtitleTooltip, overlayInnerStyle: { maxWidth: "280px" } },
                    React.createElement("div", { dir: "auto", className: cardSubtitleClass, ref: cardSubtitleRef }, formattedSubtext)),
                subtitleSuffix && (React.createElement("div", { className: "flex ml-2" }, subtitleSuffix))))),
        options && React.createElement("div", { className: actionsContainerClass }, options)));
};
const MediaPreview = (props) => {
    const { name, type, thumbUrl, noteContent, setIsBrokenUrl, ratio = "4:3", } = props;
    const [previewRect, ref] = useDimensions();
    if (type === "NOTE") {
        // excluding 32px from noteHeight due to containers top and bottom padding of 16px resp.
        const noteHeight = previewRect && previewRect !== null ? previewRect.height - 32 : 0;
        const numOfLines = Math.floor(noteHeight / 22);
        const noteContainerClass = cx("flex flex-col w-full p-4 bg-surfaceWhite rounded-t-2 border border-borderSubtle", ratio === "16:9" ? "aspect-ratio-16/9" : "aspect-ratio-4/3");
        return (React.createElement("div", { ref: ref, className: noteContainerClass },
            React.createElement("div", { className: "note-lines-container" },
                React.createElement("div", { style: {
                        height: numOfLines * 22,
                        WebkitLineClamp: numOfLines,
                    }, className: "px-4 text-body-1 border-l-2 border-borderWarning overflow-hidden line-height-22 note-container-with-limit", dangerouslySetInnerHTML: {
                        __html: noteContent,
                    } }))));
    }
    else {
        return (React.createElement("div", { className: "flex grow" },
            React.createElement("img", { "aria-hidden": true, src: thumbUrl, alt: htmlToText(name), className: cx("w-full object-cover rounded-t-2", ratio === "16:9" ? "aspect-ratio-16/9" : "aspect-ratio-4/3"), onError: () => setIsBrokenUrl(true) })));
    }
};
const LargeCard = (props) => {
    const { name, type, thumbUrl, mimeType, url = "", icon, bottomElement, noteContent = "", isActivated = false, onClick, onDoubleClick, onKeyDown, tabIndex, testId, className, ratio = "4:3", "aria-label": ariaLabel, role, } = props;
    const { isChina } = useDSContext();
    const isMouseFocus = useMouseFocusDetection();
    const fileType = getFileType(type !== null && type !== void 0 ? type : "", mimeType);
    const thumbnailIcon = getThumbnailIcon(fileType, mimeType);
    const [isBrokenUrl, setIsBrokenUrl] = useState(false);
    const { thumbnailUrl, isIcon } = getThumbUrl(type !== null && type !== void 0 ? type : "", mimeType, url, thumbUrl, 512, 512, isChina);
    const onClickOrDoubleClick = onClick || onDoubleClick;
    const containerClass = cx("flex flex-col group/card border rounded-2 outline-none focus:outline-none focus-visible:ring-1 focus-visible:ring-interactiveTwoDefault focus-visible:border-interactiveTwoDefault", isActivated
        ? "bg-decorativeSurfaceOneL border-borderSelected"
        : "border-borderSubtle bg-surfaceSubtle", {
        "hover:bg-surfaceSubtleHover hover:border-borderHover cursor-pointer": onClickOrDoubleClick && !isActivated,
        "focus-visible:bg-surfaceSubtleHover focus-visible:border-borderHover focus-within:bg-surfaceSubtleHover focus-within:border-borderHover": onClickOrDoubleClick && !isActivated && !isMouseFocus,
    }, className);
    const previewClass = cx("flex items-center justify-center bg-surfaceWhite rounded-t-2", ratio === "16:9" ? "aspect-ratio-16/9" : "aspect-ratio-4/3");
    const getAriaLabel = () => {
        if (ariaLabel)
            return ariaLabel;
        return "Media card";
    };
    const getRole = () => {
        if (role)
            return role;
        return undefined;
    };
    const getTabIndex = () => {
        if (onClick && !tabIndex)
            return 0;
        return tabIndex;
    };
    return (React.createElement(React.Fragment, null,
        React.createElement(WrapperElement, { "data-ds-version": "1.0", "data-accessibility-id": MEDIA_CARD_DATA_ACCESSIBILITY_ID, className: containerClass, onClick: onClick, onDoubleClick: onDoubleClick, onKeyDown: onKeyDown, tabIndex: getTabIndex(), "data-test-id": getTestId({ testId, appendText: "mediacard" }), "aria-label": getAriaLabel(), role: getRole() },
            !isIcon && !isBrokenUrl ? (React.createElement(MediaPreview, { name: htmlToText(name), type: type, thumbUrl: thumbnailUrl, noteContent: noteContent, ratio: ratio, setIsBrokenUrl: setIsBrokenUrl })) : (React.createElement("div", { className: previewClass }, React.cloneElement(icon ? icon : thumbnailIcon, {
                className: `!w-1/5 !h-auto ${thumbnailIcon.props.className}`,
            }))),
            React.createElement("div", { className: "flex items-center p-3 rounded-b-2" },
                React.createElement(MediumCard, Object.assign({}, props, { thumbUrl: "" })))),
        bottomElement && React.createElement(BottomComponent, { bottomElement: bottomElement })));
};
const MediaCard = (props) => {
    const { cardType = "medium", bottomElement, onClick, onDoubleClick = noop, onKeyDown = noop, tabIndex, actionsDropdownVisibility = false, testId, className, } = props;
    const isMouseFocus = useMouseFocusDetection();
    const [isActionsVisible, setActionsVisible] = useState(false);
    useEffect(() => {
        if (actionsDropdownVisibility) {
            setActionsVisible(true);
        }
        else {
            setTimeout(() => {
                setActionsVisible(false);
            }, 250);
        }
    }, [actionsDropdownVisibility]);
    const mediumContainerClass = cx("flex items-center p-3 border group/card rounded-2", mediaCardBackgroundStyles(props, isMouseFocus), className);
    const getRole = () => {
        const { role } = props;
        if (role)
            return role;
        return undefined;
    };
    const getAriaLabel = () => {
        const { "aria-label": ariaLabel } = props;
        if (ariaLabel)
            return ariaLabel;
        return "Media card";
    };
    const getTabIndex = () => {
        if (onClick && !tabIndex)
            return 0;
        return tabIndex;
    };
    if (cardType === "medium")
        return (React.createElement(React.Fragment, null,
            React.createElement(WrapperElement, { "data-ds-version": "1.0", "data-accessibility-id": MEDIA_CARD_DATA_ACCESSIBILITY_ID, className: mediumContainerClass, onClick: onClick, onDoubleClick: onDoubleClick, onKeyDown: onKeyDown, tabIndex: getTabIndex(), "data-test-id": getTestId({ testId, appendText: "mediacard" }), role: getRole(), "aria-label": getAriaLabel() },
                React.createElement(MediumCard, Object.assign({}, props, { actionsDropdownVisibility: isActionsVisible }))),
            bottomElement && React.createElement(BottomComponent, { bottomElement: bottomElement })));
    else if (cardType === "large")
        return (React.createElement(LargeCard, Object.assign({}, props, { actionsDropdownVisibility: isActionsVisible })));
    else
        return (React.createElement(SmallCard, Object.assign({}, props, { actionsDropdownVisibility: isActionsVisible })));
};
const MediaCardSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0")
        return React.createElement(MediaCardV2, Object.assign({}, propsWithoutLegacy));
    return (React.createElement(MediaCard, Object.assign({}, propsWithoutLegacy, legacyProps)));
};
export { MediaCardSelector as MediaCard };
//# sourceMappingURL=MediaCard.js.map