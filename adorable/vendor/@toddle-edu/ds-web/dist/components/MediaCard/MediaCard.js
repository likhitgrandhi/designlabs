import React, { useEffect, useRef, useState } from "react";
import cx from "classnames";
import { formatBytes, getThumbnailIcon, getFileType, getThumbUrl, } from "../../Utils/attachmentHelpers";
import useDimensions from "../../hooks/useDimensions";
import { detectTouchDevice, getTestId, htmlToText, } from "../../Utils/commonHelpers";
import { ProgressIndicator } from "../ProgressIndicator";
import { Tooltip } from "../../deprecated/Tooltip";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import useMouseFocusDetection from "../../hooks/useMouseFocusDetection";
import { useDSContext } from "../../Utils/DSContext";
import { MEDIA_CARD_DATA_ACCESSIBILITY_ID } from "./utils";
const BottomComponent = (props) => {
    const { bottomElement } = props;
    return React.createElement("div", { className: "mt-2" }, bottomElement);
};
const mediaCardBackgroundStyles = (props, isMouseFocus) => {
    const { isActivated = false, onClick, onDoubleClick, disabled = false, } = props;
    const onClickOrDoubleClick = onClick || onDoubleClick;
    const isNotActivatedAndDisabled = !isActivated && !disabled;
    return cx(isActivated && !disabled
        ? "bg-surface-primary-selected border-border-selected"
        : "border-secondary bg-surface-secondary-enabled", {
        "outline-none hover:bg-surface-secondary-hover hover:border-hover": onClickOrDoubleClick && isNotActivatedAndDisabled,
        "focus-active:bg-surface-secondary-hover focus-active:border-hover focus-within:bg-surface-secondary-hover focus-within:border-hover": onClickOrDoubleClick && isNotActivatedAndDisabled && !isMouseFocus,
        "cursor-pointer": onClickOrDoubleClick && !disabled,
    }, disabled && "opacity-80 cursor-not-allowed");
};
const SmallCard = (props) => {
    const { name, type, mimeType, icon, options, bottomElement, onClick, onDoubleClick, onKeyDown, showActionsOnHover = false, actionsDropdownVisibility = false, testId, className, hideThumbnail = false, disabled = false, isActivated, role, tabIndex, "aria-label": ariaLabel, } = props;
    const isMouseFocus = useMouseFocusDetection();
    const fileType = getFileType(type !== null && type !== void 0 ? type : "", mimeType);
    const thumbnailIcon = getThumbnailIcon(fileType, mimeType);
    const isTouchScreen = detectTouchDevice();
    const smallCardTitleRef = useRef(null);
    const showTooltip = useTooltipVisibilityObserver({
        elementRef: smallCardTitleRef,
        dependencies: [name],
    });
    const containerClass = cx("flex items-center group/card gap-2 justify-center pl-2 p-1 h-9 keyboard-focus-ring", "rounded-1.5 border", mediaCardBackgroundStyles(props, isMouseFocus), className);
    const titleContainerClasses = cx("grow truncate");
    const showActionsOnVisibilityOrHover = actionsDropdownVisibility || !showActionsOnHover;
    const showActions = !disabled || showActionsOnVisibilityOrHover;
    const actionsContainerClass = cx("shrink-0 keyboard-focus-ring", showActionsOnVisibilityOrHover || isTouchScreen
        ? "opacity-100"
        : "opacity-0 w-[1px] overflow-hidden", showActions && "group-hover/card:opacity-100 group-hover/card:w-fit", !isMouseFocus &&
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
        if (disabled)
            return undefined;
        else if (onClick && !tabIndex)
            return 0;
        return tabIndex;
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { "data-ds-version": "2.0", "data-accessibility-id": MEDIA_CARD_DATA_ACCESSIBILITY_ID, className: containerClass, onClick: !disabled ? onClick : undefined, onDoubleClick: !disabled ? onDoubleClick : undefined, "data-test-id": getTestId({ testId, appendText: "mediacard" }), tabIndex: getTabIndex(), "aria-label": getAriaLabel(), onKeyDown: !disabled ? onKeyDown : undefined, role: getRole(), "aria-disabled": disabled },
            !hideThumbnail && (React.createElement("div", { className: "flex" }, React.cloneElement(icon ? icon : thumbnailIcon, {
                size: "x-small",
            }))),
            React.createElement("div", { className: titleContainerClasses },
                React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "280px" }, placement: "bottom", tooltip: htmlToText(name), visible: !disabled && showTooltip },
                    React.createElement("div", { dir: "auto", ref: smallCardTitleRef, className: "text-body-s text-primary max-w-full w-fit truncate" }, htmlToText(name)))),
            options && React.createElement("div", { className: actionsContainerClass }, options)),
        bottomElement && React.createElement(BottomComponent, { bottomElement: bottomElement })));
};
const MediumCard = (props) => {
    const { name, type, size = 0, thumbUrl, icon, subtext = "", options, mimeType, pageCount, showActionsOnHover = false, actionsDropdownVisibility = false, progress, showSubtext = true, titleSuffix, subtitleSuffix, hideThumbnail = false, disabled = false, } = props;
    const isMouseFocus = useMouseFocusDetection();
    const cardTitleRef = useRef(null);
    const cardSubtitleRef = useRef(null);
    const [isBrokenUrl, setIsBrokenUrl] = useState(false);
    const fileType = getFileType(type !== null && type !== void 0 ? type : "", mimeType);
    const thumbnailIcon = getThumbnailIcon(fileType, mimeType);
    const isTouchScreen = detectTouchDevice();
    const showTitleTooltip = useTooltipVisibilityObserver({
        elementRef: cardTitleRef,
        dependencies: [name],
    });
    const showSubtitleTooltip = useTooltipVisibilityObserver({
        elementRef: cardSubtitleRef,
        dependencies: [subtext],
    });
    const showActionsOnVisibilityOrHover = actionsDropdownVisibility || !showActionsOnHover;
    const showActions = !disabled || showActionsOnVisibilityOrHover;
    const actionsContainerClass = cx("shrink-0", showActionsOnVisibilityOrHover || isTouchScreen
        ? "opacity-100"
        : "opacity-0 w-[1px] overflow-hidden", showActions && "group-hover/card:opacity-100 group-hover/card:w-fit", !isMouseFocus &&
        "group-focus-visible/card:opacity-100 group-focus-within/card:opacity-100 group-focus-visible/card:w-fit group-focus-within/card:w-fit");
    const thumbnailClass = cx("flex h-9 w-9 rounded-2 object-cover");
    const titleContainerClasses = cx("grow truncate", !hideThumbnail);
    const cardTitleClass = cx("text-body text-primary truncate");
    const cardSubtitleClass = cx("text-body-s text-secondary truncate");
    const showPreviewLoader = progress !== undefined && progress >= 0 && progress < 100;
    const formattedSubtext = subtext !== "" ? (subtext) : type === "WORKBOOK" ? (pageCount) : (React.createElement(React.Fragment, null,
        fileType,
        size > 0 && ` (${formatBytes(size, 1)})`));
    const renderThumbnail = () => {
        if (hideThumbnail)
            return null;
        return thumbUrl && !isBrokenUrl ? (React.createElement("img", { src: thumbUrl, alt: htmlToText(name), "aria-hidden": true, className: thumbnailClass, onError: () => setIsBrokenUrl(true) })) : (React.createElement("div", { className: "flex shrink-0 items-center justify-center h-9 w-9 rounded-2 bg-surface-primary-enabled" }, React.cloneElement(icon ? icon : thumbnailIcon, {
            size: "xx-small",
        })));
    };
    return (React.createElement(React.Fragment, null,
        !hideThumbnail && (React.createElement("div", { className: "relative shrink-0" },
            renderThumbnail(),
            showPreviewLoader && (React.createElement("span", { className: "absolute inset-0 rounded-2 bg-surfaceDark/75" })),
            showPreviewLoader && (React.createElement("span", { className: "absolute inset-1.5" },
                React.createElement(ProgressIndicator, { variant: "preview-loader", progress: progress, "aria-label": "Loading preview" }))))),
        React.createElement("div", { className: titleContainerClasses },
            React.createElement("div", { className: "flex items-center" },
                React.createElement(Tooltip, { tooltip: htmlToText(name), visible: !disabled && showTitleTooltip, overlayInnerStyle: { maxWidth: "280px" } },
                    React.createElement("div", { dir: "auto", className: cardTitleClass, ref: cardTitleRef }, htmlToText(name))),
                titleSuffix && React.createElement("div", { className: "flex ml-2" }, titleSuffix)),
            showSubtext && (React.createElement("div", { className: "flex items-center" },
                React.createElement(Tooltip, { tooltip: formattedSubtext, visible: !disabled && showSubtitleTooltip, overlayInnerStyle: { maxWidth: "280px" } },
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
            React.createElement("img", { src: thumbUrl, "aria-hidden": true, alt: htmlToText(name), className: cx("w-full object-cover rounded-t-[7px]", ratio === "16:9" ? "aspect-ratio-16/9" : "aspect-ratio-4/3"), onError: () => setIsBrokenUrl(true) })));
    }
};
const MediaPreviewWrapper = (props) => {
    const { name, type, thumbUrl, mimeType, url = "", icon, bottomElement, noteContent = "", isActivated = false, onClick, onDoubleClick, onKeyDown, testId, className, ratio = "4:3", disabled = false, showMediaPreview = false, audioWaveFormPlayer, showActionsOnHover = false, role, tabIndex, "aria-label": ariaLabel, } = props;
    const { isChina } = useDSContext();
    const fileType = getFileType(type !== null && type !== void 0 ? type : "", mimeType);
    const thumbnailIcon = getThumbnailIcon(fileType, mimeType);
    const [isBrokenUrl, setIsBrokenUrl] = useState(false);
    const { thumbnailUrl, isIcon } = getThumbUrl(type !== null && type !== void 0 ? type : "", mimeType, url, thumbUrl, 512, 512, isChina);
    const onClickOrDoubleClick = onClick || onDoubleClick;
    const isNotActivatedAndDisabled = !isActivated && !disabled;
    const isMouseFocus = useMouseFocusDetection();
    const containerClass = cx("flex flex-col group/card border rounded-2 outline-none keyboard-focus-ring", isActivated && !disabled
        ? "bg-surface-primary-selected border-border-selected"
        : "border-secondary bg-surface-secondary-enabled", {
        "hover:bg-surface-secondary-hover hover:border-hover": onClickOrDoubleClick && isNotActivatedAndDisabled,
        "focus-active:bg-surface-secondary-hover focus-active:border-hover focus-within:bg-surface-secondary-hover focus-within:border-hover": onClickOrDoubleClick && isNotActivatedAndDisabled && !isMouseFocus,
        "cursor-pointer": onClickOrDoubleClick && !disabled,
    }, disabled && "opacity-80 cursor-not-allowed", className);
    const previewClass = cx("flex items-center justify-center bg-surface-primary-enabled rounded-t-2", ratio === "16:9" ? "aspect-ratio-16/9" : "aspect-ratio-4/3");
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
        if (disabled)
            return undefined;
        else if (onClick && !tabIndex)
            return 0;
        return tabIndex;
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { "data-ds-version": "2.0", "data-accessibility-id": MEDIA_CARD_DATA_ACCESSIBILITY_ID, className: containerClass, onClick: !disabled ? onClick : undefined, onDoubleClick: !disabled ? onDoubleClick : undefined, "data-test-id": getTestId({ testId, appendText: "mediacard" }), tabIndex: getTabIndex(), "aria-label": getAriaLabel(), onKeyDown: !disabled ? onKeyDown : undefined, role: getRole(), "aria-disabled": disabled },
            showMediaPreview && (React.createElement(React.Fragment, null, !isIcon && !isBrokenUrl ? (React.createElement(MediaPreview, { name: htmlToText(name), type: type, thumbUrl: thumbnailUrl, noteContent: noteContent, ratio: ratio, setIsBrokenUrl: setIsBrokenUrl })) : (React.createElement("div", { className: previewClass }, React.cloneElement(icon ? icon : thumbnailIcon, {
                className: `!w-1/5 !h-auto ${thumbnailIcon.props.className}`,
            }))))),
            fileType === "Audio" && audioWaveFormPlayer ? (audioWaveFormPlayer) : (React.createElement("div", { className: "flex items-center rounded-b-2 p-2 h-14 gap-2" },
                React.createElement(MediumCard, Object.assign({}, props, { thumbUrl: showMediaPreview ? "" : thumbUrl }))))),
        bottomElement && React.createElement(BottomComponent, { bottomElement: bottomElement })));
};
export const MediaCardV2 = (props) => {
    const { cardType = "medium", actionsDropdownVisibility = false } = props;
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
    if (cardType === "medium")
        return (React.createElement(MediaPreviewWrapper, Object.assign({}, props, { actionsDropdownVisibility: isActionsVisible })));
    else
        return (React.createElement(SmallCard, Object.assign({}, props, { actionsDropdownVisibility: isActionsVisible })));
};
//# sourceMappingURL=MediaCard.js.map