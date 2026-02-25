/* eslint-disable react/display-name */
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState, } from "react";
import { ChevronLeftOutlined, ChevronRightOutlined, CloseOutlined, } from "@toddle-edu/ds-icons";
import { IconButton } from "../../../deprecated/Button";
import { MediaCard } from "../../../deprecated/MediaCard";
import { getTestId } from "../../../Utils/commonHelpers";
import cx from "classnames";
import { WrapperElement } from "../Utils";
const GAP_BETWEEN_MEDIA_CARDS = 12;
export const MediaCardContainerV2 = forwardRef((mediaCardProps, ref) => {
    const { id, attachments, handleLeftClick, handleRightClick, onDeleteClick, onClickMediaCard, testId, inputRef, } = mediaCardProps;
    const mediaCardContainerRef = useRef(null);
    const deleteButtonsRef = useRef([]);
    const [chevronDisplayValues, setChevronDisplayValues] = useState({
        left: "none",
        right: "flex",
    });
    const scrollToElement = (element, scrollAmount, scrollingToLeft = false) => {
        if (scrollingToLeft) {
            element.scrollLeft -= scrollAmount;
            return;
        }
        element.scrollLeft += scrollAmount;
    };
    useImperativeHandle(ref, () => ({
        scrollLeft: () => {
            if (!mediaCardContainerRef.current)
                return; // could also throw an error here
            const mediaCardContainerBoundingRect = mediaCardContainerRef.current.getBoundingClientRect();
            const { left: containerLeft, right: containerRight } = mediaCardContainerBoundingRect;
            const mediaCardElements = mediaCardContainerRef.current.children;
            for (let index = mediaCardElements.length - 1; index >= 0; index--) {
                const mediaCardElementBoundingRect = mediaCardElements[index].getBoundingClientRect();
                const { left: elementLeft, right: elementRight } = mediaCardElementBoundingRect;
                const isPartOfMediaCardVisible = elementLeft < containerLeft && containerLeft < elementRight;
                const mediaCardIsImmediatelyBeforeContainerLeft = elementRight < containerLeft;
                /**
                 * If we find any media card element that is either half visible or
                 * is immidiately before the container left, we scroll to that element
                 *
                 * Note: We are looping from the last element to the first element
                 * because we want to scroll to the last element that is visible
                 * and not the first element that is visible
                 *
                 */
                if (isPartOfMediaCardVisible ||
                    mediaCardIsImmediatelyBeforeContainerLeft) {
                    const scrollAmount = containerRight - elementRight - GAP_BETWEEN_MEDIA_CARDS / 2;
                    scrollToElement(mediaCardContainerRef.current, scrollAmount, true);
                    return;
                }
            }
        },
        scrollRight: () => {
            if (!mediaCardContainerRef.current)
                return; // could also throw an error
            const mediaCardContainerBoundingRect = mediaCardContainerRef.current.getBoundingClientRect();
            const { left: containerLeft, right: containerRight } = mediaCardContainerBoundingRect;
            const mediaCardElements = mediaCardContainerRef.current.children;
            for (const mediaCardElement of mediaCardElements) {
                const mediaCardElementBoundingRect = mediaCardElement.getBoundingClientRect();
                const { left: elementLeft, right: elementRight } = mediaCardElementBoundingRect;
                const isPartOfMediaCardVisible = elementLeft < containerRight && containerRight < elementRight;
                const mediaCardIsImmidiatelyAfterContainerRight = elementRight >= containerRight;
                /**
                 * If we find any media card element that is either half visible or
                 * is immidiately after the container right, we scroll to that element
                 */
                if (isPartOfMediaCardVisible ||
                    mediaCardIsImmidiatelyAfterContainerRight) {
                    const scrollAmount = elementLeft - containerLeft - GAP_BETWEEN_MEDIA_CARDS / 2;
                    scrollToElement(mediaCardContainerRef.current, scrollAmount);
                    return;
                }
            }
        },
    }));
    useEffect(() => {
        var _a;
        if (!mediaCardContainerRef.current)
            return;
        function updateScrollButtonsVisibility() {
            if (!mediaCardContainerRef.current)
                return;
            const scrollLeft = mediaCardContainerRef.current.scrollLeft;
            const clientWidth = mediaCardContainerRef.current.clientWidth;
            const scrollWidth = mediaCardContainerRef.current.scrollWidth;
            const isScrollLeftButtonVisible = scrollLeft > 0;
            const isScrollRightButtonVisible = scrollLeft + clientWidth < scrollWidth;
            setChevronDisplayValues({
                left: isScrollLeftButtonVisible ? "flex" : "none",
                right: isScrollRightButtonVisible ? "flex" : "none",
            });
        }
        updateScrollButtonsVisibility();
        (_a = mediaCardContainerRef.current) === null || _a === void 0 ? void 0 : _a.addEventListener("scroll", updateScrollButtonsVisibility);
        return () => {
            var _a;
            (_a = mediaCardContainerRef.current) === null || _a === void 0 ? void 0 : _a.removeEventListener("scroll", updateScrollButtonsVisibility);
        };
    }, [attachments]);
    useEffect(() => {
        var _a;
        deleteButtonsRef.current = (_a = mediaCardContainerRef.current) === null || _a === void 0 ? void 0 : _a.querySelectorAll("[data-name='attachment-delete-button']");
    }, [attachments]);
    // Handles focus when delete button is clicked
    const handleDeleteButtonFocus = (index) => {
        var _a, _b, _c;
        if (attachments.length === 1) {
            (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus(); // focus on input if only one attachment is present
        }
        else if (deleteButtonsRef.current.length > 0) {
            if (index === 0) {
                (_b = deleteButtonsRef.current[1]) === null || _b === void 0 ? void 0 : _b.focus();
            }
            else {
                (_c = deleteButtonsRef.current[index - 1]) === null || _c === void 0 ? void 0 : _c.focus();
            }
        }
    };
    //CSS Styles
    const deleteButtonPositionStyles = cx("absolute top-0.5 right-0", "translate-x-1/2 -translate-y-1/2");
    const deleteButtonFocusStyles = "group-focus-within/card:opacity-100 focus-visible:outline-interactive-semantic-info";
    const deleteButtonStyles = cx("inline-flex items-center justify-center", "border-1 border-white bg-[var(--icon-secondary)]", "h-5 w-5", "rounded-full", "cursor-pointer", "opacity-0 group-hover/card:opacity-100", deleteButtonPositionStyles, deleteButtonFocusStyles);
    const attachmentScrollButtonClass = "bg-surface-primary-enabled absolute";
    // counter to keep track of image count
    let imageCount = 0;
    return (React.createElement("div", { className: "overflow-hidden chatbar-media-container", "aria-label": "Media attachments container" },
        React.createElement("div", { className: "flex items-center overflow-auto scroll-smooth w-full gap-3 py-2", id: id, ref: mediaCardContainerRef },
            React.createElement(IconButton, { onClick: handleLeftClick, tabIndex: -1, dsVersion: "2.0", "aria-hidden": true, icon: React.createElement(ChevronLeftOutlined, { style: { color: "var(--icon-secondary)" } }), size: "medium", variant: "neutral", type: "outlined", className: cx(attachmentScrollButtonClass, "-left-3"), style: {
                    zIndex: 1000,
                    display: chevronDisplayValues.left,
                }, testId: getTestId({ testId, appendText: "media-left" }) }),
            attachments.map((item, index) => {
                var _a;
                if (item.type === "IMAGE") {
                    imageCount++;
                }
                const attachmentDeleteButton = (React.createElement("button", { onClick: (e) => {
                        onDeleteClick(item.id);
                        e.stopPropagation();
                        handleDeleteButtonFocus(index);
                    }, onKeyDown: (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            onDeleteClick(item.id);
                            e.stopPropagation();
                            handleDeleteButtonFocus(index);
                        }
                    }, "data-name": "attachment-delete-button", "aria-label": "Delete attachment", "aria-describedby": item.type === "IMAGE" ? item.url : item.id, className: deleteButtonStyles, "data-test-id": getTestId({ testId, appendText: "media-delete" }) },
                    React.createElement(CloseOutlined, { size: "xxx-small", className: "text-reverse" })));
                return item.type === "IMAGE" ? (React.createElement("span", { className: "relative inline-block group/card", key: item.id },
                    React.createElement("button", { key: item.id, "aria-label": "Preview image", "aria-describedby": item.url, className: "flex relative shrink-0 grow-0 w-14 h-14 cursor-pointer group/card rounded-2 keyboard-focus-ring", "data-test-id": getTestId({
                            testId,
                            appendText: "mediacard",
                        }), onClick: () => onClickMediaCard(item), onKeyDown: (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                onClickMediaCard(item);
                            }
                        } },
                        React.createElement("img", { src: item.url, id: item.url, alt: (_a = item.altText) !== null && _a !== void 0 ? _a : `Image ${imageCount}`, className: "w-14 h-14 rounded-2" })),
                    attachmentDeleteButton)) : (React.createElement(WrapperElement, { key: item.id, className: "w-[240px] h-14 relative shrink-0 grow-0 group/card", onKeyDown: (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            onClickMediaCard(item);
                        }
                    } },
                    React.createElement("span", { id: item.id },
                        React.createElement(MediaCard, Object.assign({}, item, { name: item.name, "aria-label": item.name, type: item.type, mimeType: item.mimeType, url: item.url, thumbUrl: item.thumbUrl, showActionsOnHover: true, dsVersion: "2.0", onClick: () => {
                                onClickMediaCard(item);
                            }, testId: testId }))),
                    attachmentDeleteButton));
            }),
            React.createElement(IconButton, { onClick: handleRightClick, tabIndex: -1, "aria-hidden": true, dsVersion: "2.0", icon: React.createElement(ChevronRightOutlined, { style: { color: "var(--icon-secondary)" } }), size: "medium", variant: "neutral", type: "outlined", className: cx(attachmentScrollButtonClass, "-right-3"), style: {
                    zIndex: 1000,
                    display: chevronDisplayValues.right,
                }, testId: getTestId({ testId, appendText: "media-right" }) }))));
});
//# sourceMappingURL=MediaCardContainer.js.map