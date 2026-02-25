import React, { useEffect, useRef, memo, useState, useMemo } from "react";
import ReactDOM from "react-dom";
import cx from "classnames";
import { Checkbox } from "../../../deprecated/Checkbox";
import { DeleteOutlined, DotsSixVerticalOutlined } from "@toddle-edu/ds-icons";
import { Tooltip } from "../../../deprecated/Tooltip";
import { IconButton } from "../../../deprecated/Button";
import { setEndOfContenteditable, getTestId, ConditionalWrapper, } from "../../../Utils/commonHelpers";
import ContentEditable from "react-contenteditable";
import { getNewItem } from "../Util";
export const DragAndDropListItem = memo(({ item, provided, index, snapshot, onChange, itemList, listType, itemPlaceholder, currentActiveItem, setCurrentActiveItem, testId, showDeleteItemButton = true, alwaysShowDragIcon = false, mode = "edit", setDraggedItemRef, isDragActive, currentDragDestination = 0, currentDraggingElement, showAddAnotherItemButton, onBlur, canDeleteAllItems, disableDragForEmptyItem, placement, showSeparator, isDraggingAbove, currentDraggingIndex = -1, isDraggable = true, }) => {
    const itemRef = useRef(null);
    const { id: itemId, disabled, disabledTooltip, isSelected, value: itemValue, } = item;
    const { isDragging } = snapshot;
    const isItemActive = currentActiveItem === itemId;
    const textDivRef = useRef(null);
    const [inputInFocus, setInputInFocus] = useState(false);
    const dndListItemId = useMemo(() => `dndListItem-${itemId}`, [itemId]);
    useEffect(() => {
        if (textDivRef.current) {
            const textAreaElementRef = textDivRef.current;
            if (isDragging) {
                textAreaElementRef.blur();
            }
            else if (isItemActive) {
                textAreaElementRef.focus();
            }
            else {
                textAreaElementRef.blur();
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isDragging, currentActiveItem]);
    const itemIdBeforeCapture = itemId === currentDraggingElement;
    const isDisabledTooltipVisible = !!disabled && !!disabledTooltip;
    const isItemBeingDragged = itemIdBeforeCapture;
    const onTextChange = (value) => {
        // space in value passed by content editable is of form &nbsp; non breaking space
        // so here we are replacing each &nbsp; character with a regular space ' ';
        let filteredValue = value.replace(/&nbsp;/g, " ");
        // Check if the value is empty or only contains <br> tags
        if (!filteredValue || filteredValue.trim() === "<br>") {
            filteredValue = "";
        }
        const updatedItemValue = Object.assign(Object.assign({}, item), { value: filteredValue });
        const updatedItemList = itemList.map((listItem) => itemId === listItem.id ? updatedItemValue : listItem);
        onChange(updatedItemList, { action: "update", id: itemId });
    };
    const onEnterKeyDown = () => {
        const updatedItemList = [...itemList];
        const currentIndex = updatedItemList.findIndex((item) => item.id === itemId);
        const newItem = getNewItem();
        updatedItemList.splice(currentIndex + 1, 0, newItem);
        onChange(updatedItemList, { action: "create", id: newItem.id });
        setCurrentActiveItem(newItem.id);
    };
    const onKeyDown = (e) => {
        const isEnterPressed = e.key === "Enter" && !e.shiftKey;
        if (isEnterPressed) {
            e.preventDefault();
        }
        const shouldNotCreateNewItem = !isEnterPressed || mode !== "edit" || !showAddAnotherItemButton;
        if (shouldNotCreateNewItem)
            return;
        onEnterKeyDown();
    };
    const onCheckboxToggle = () => {
        const updatedItemList = itemList.map((listItem) => listItem.id === itemId ? Object.assign(Object.assign({}, item), { isSelected: !isSelected }) : listItem);
        onChange(updatedItemList);
    };
    const onDeleteButtonClick = () => {
        // delete only if there is more than one item in the list
        if (itemList.length === 1 && !canDeleteAllItems) {
            return;
        }
        const updatedItemList = itemList.filter((listItem) => listItem.id !== itemId);
        onChange(updatedItemList, { action: "delete", id: itemId });
    };
    // Removes empty lines and whitespace
    const extractPasteLines = (pastedText) => {
        return pastedText
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean);
    };
    /**
     * Moves the text cursor to the end of the content within the text div element.
     *
     * This function manipulates the DOM selection to position the caret at the end
     * of the text content in the referenced div element. It creates a new range,
     * selects all content within the element, collapses the range to the end position,
     * and then applies this selection to move the cursor.
     *
     */
    const moveCursorToEnd = () => {
        const currentElement = textDivRef.current;
        const selection = window.getSelection();
        if (selection && currentElement) {
            const range = document.createRange();
            range.selectNodeContents(currentElement);
            range.collapse(false); // false moves caret to the end
            selection.removeAllRanges(); // Clear existing selections
            selection.addRange(range);
        }
    };
    // Insert first line as a new line with line break and update the item list (preserves undo with execCommand)
    const insertFirstLineAsNewLine = (firstLine) => {
        const currentElement = textDivRef.current;
        const currentContent = (currentElement === null || currentElement === void 0 ? void 0 : currentElement.innerHTML) || "";
        // Check if current item is empty
        const isCurrentItemEmpty = !currentContent || currentContent.trim() === "";
        // Only add newline if there's existing content
        const firstLineToInsert = isCurrentItemEmpty
            ? firstLine
            : `\n${firstLine}`;
        document.execCommand("insertText", false, firstLineToInsert);
        const updatedContent = (currentElement === null || currentElement === void 0 ? void 0 : currentElement.innerHTML) || "";
        const updatedCurrentItem = Object.assign(Object.assign({}, item), { value: updatedContent });
        return itemList.map((listItem) => listItem.id === itemId ? updatedCurrentItem : listItem);
    };
    // Create new empty list items for each remaining line to be pasted
    const createNewItemsForRemainingLines = (remainingLines, updatedItemListWithFirstLine) => {
        const currentIndex = itemList.findIndex((item) => item.id === itemId);
        if (currentIndex < 0) {
            return { updatedList: updatedItemListWithFirstLine, newItemIds: [] };
        }
        const updatedList = [...updatedItemListWithFirstLine];
        const newItemIds = [];
        remainingLines.forEach((text, idx) => {
            const newItem = getNewItem();
            newItem.value = ""; // Start with empty value for proper execCommand behavior
            newItemIds.push(newItem.id);
            updatedList.splice(currentIndex + 1 + idx, 0, newItem);
        });
        return { updatedList, newItemIds };
    };
    // Fill each new item with its corresponding text using execCommand (for undo support)
    const populateNewItemsWithText = (remainingLines, newItemIds) => {
        remainingLines.forEach((text, idx) => {
            const newItemId = newItemIds[idx];
            const newItemElement = document.getElementById(`dndListItem-${newItemId}`);
            if (newItemElement) {
                newItemElement.focus();
                document.execCommand("insertText", false, text);
            }
        });
    };
    // Set focus to the last created item after paste operation
    const focusLastCreatedItem = (newItemIds) => {
        if (newItemIds.length === 0)
            return;
        const lastNewItemId = newItemIds[newItemIds.length - 1];
        setCurrentActiveItem(lastNewItemId);
        const lastItemElement = document.getElementById(`dndListItem-${lastNewItemId}`);
        if (lastItemElement) {
            lastItemElement.focus();
        }
    };
    // Handle pasting multiple lines of text
    const handleMultiLinePaste = (lines) => {
        moveCursorToEnd();
        const updatedItemListWithFirstLine = insertFirstLineAsNewLine(lines[0]);
        const remainingLines = lines.slice(1);
        const { updatedList, newItemIds } = createNewItemsForRemainingLines(remainingLines, updatedItemListWithFirstLine);
        onChange(updatedList, { action: "create", id: itemId });
        requestAnimationFrame(() => {
            populateNewItemsWithText(remainingLines, newItemIds);
            focusLastCreatedItem(newItemIds);
        });
    };
    // Handle pasting single line of text (uses execCommand for undo support)
    const handleSingleLinePaste = (pastedText) => {
        document.execCommand("insertText", false, pastedText);
    };
    // Drag and Drop Paste Handler
    /**
     * Handles paste events for the drag and drop list item.
     *
     * This function intercepts clipboard paste operations and processes the pasted content
     * based on whether it contains single or multiple lines of text.
     *
     * @remarks
     * For multi-line content:
     * - Always moves cursor to the end of content before pasting (ignores original cursor position)
     * - Inserts the first line as a new line with line break
     * - Creates multiple list items for each remaining line
     * - Uses execCommand('insertText') for all lines to integrate with native undo stack
     * - Each item's text can be individually undone with Ctrl+Z
     *
     * For single-line content:
     * - Uses execCommand('insertText') to insert text at current cursor position
     * - Integrates with browser's native undo stack for proper Ctrl+Z behavior
     *
     * @notes
     * - Although execCommand('insertText') is deprecated, it is the only way to maintain the undo stack while pasting text
     */
    const onPaste = (e) => {
        e.preventDefault();
        const pastedText = e.clipboardData.getData("text/plain");
        const lines = extractPasteLines(pastedText);
        if (lines.length > 1) {
            handleMultiLinePaste(lines);
        }
        else {
            handleSingleLinePaste(pastedText);
        }
    };
    const listItemContainerClasses = cx("rounded-1 relative group dnd-item-container-v2", itemIdBeforeCapture ? "p-1" : "", "focus-visible:outline-offset-[-1px]", "keyboard-focus-ring group/dnd", { "pl-8 -ml-8": isDraggable } // Padding & Negative margin needed for Drag Handles
    );
    const listItemContentWrapperClasses = cx("flex items-start break-words p-1 pt-0.5 rounded-1", isDragging
        ? "border border-secondary bg-surface-primary-enabled"
        : "border-none", {
        "group-hover:bg-surface-primary-hover": mode === "edit",
    });
    const listIndexClasses = cx("w-5 h-5 mt-0.5 border-secondary", "bg-surface-tertiary-enabled rounded-1 border", "text-label-s flex items-center justify-center shrink-0", disabled && mode === "view" ? "text-disabled" : "text-primary");
    const deleteIconClasses = cx("mt-0.5 ml-1 delete-button", "opacity-0", !isDragActive &&
        "group-hover/dnd:opacity-100 group-focus-within/dnd:opacity-100", isItemBeingDragged && "opacity-100");
    const dragHandleClasses = cx("p-0.5 absolute flex items-center justify-center cursor-grab rounded-1", "focus:flex focus:rounded-1 focus-visible:outline-offset-[-1px]", "keyboard-focus-ring", "hover:bg-surface-primary-active", isItemBeingDragged && "bg-surface-primary-active", alwaysShowDragIcon ? "opacity-100" : "opacity-0", !isDragActive &&
        "group-hover/dnd:opacity-100 group-focus-within/dnd:opacity-100", isItemBeingDragged && "opacity-100");
    const textAreaClasses = cx("text-body border-none ml-1.5 mt-0.5 focus:outline-none resize-none", "flex-1 placeholder-text-placeholder dnd-item-text-v2", mode === "view" ? "cursor-default" : "cursor-text", disabled && mode === "view" ? "text-disabled w-fit" : "text-primary");
    const activeSeparatorIndex = (() => {
        if (isDraggingAbove === null) {
            return currentDraggingIndex - 1;
        }
        else if (isDraggingAbove)
            return currentDragDestination - 1;
        return currentDragDestination;
    })();
    const itemSeparatorClasses = cx("h-0.25", isDragActive && activeSeparatorIndex === index
        ? "bg-[var(--border-active)]"
        : "bg-[var(--border-secondary)]");
    const separatorStyles = {
        paddingTop: itemIdBeforeCapture || showSeparator ? "8px" : "0px",
        display: isDragging ? "none" : "block",
    };
    const showDeleteButton = showDeleteItemButton &&
        mode === "edit" &&
        !isDragging &&
        (itemList.length !== 1 || canDeleteAllItems);
    const renderDragIcon = itemList.length !== 1 &&
        (!disableDragForEmptyItem
            ? true
            : (itemValue && !inputInFocus) || index !== itemList.length - 1);
    const handleKeyDownOnDragIcon = (e) => {
        if (e.code === "Space" && itemRef.current) {
            setDraggedItemRef((oldRef) => {
                if (oldRef !== itemRef.current) {
                    return itemRef.current;
                }
                return oldRef;
            });
        }
    };
    const handleTextAreaBlur = (evt) => {
        setInputInFocus(false);
        onBlur === null || onBlur === void 0 ? void 0 : onBlur(evt);
    };
    const handleTextAreaFocus = () => {
        if (!itemValue && index === itemList.length - 1) {
            setInputInFocus === null || setInputInFocus === void 0 ? void 0 : setInputInFocus(true);
        }
        setCurrentActiveItem(itemId);
        const textAreaElement = textDivRef.current;
        setEndOfContenteditable(textAreaElement);
    };
    const renderSeparatorWhenDragging = showSeparator || (currentDragDestination === index && isDragActive);
    const renderDragHandle = () => {
        if (!isDraggable)
            return;
        return (renderDragIcon && (React.createElement("span", Object.assign({ className: dragHandleClasses, style: Object.assign({ left: "7px" }, dragHandleStyles), tabIndex: renderDragIcon ? 0 : -1, onKeyDown: handleKeyDownOnDragIcon, "aria-label": "Drag button", role: "button" }, (renderDragIcon && provided.dragHandleProps)),
            React.createElement(DotsSixVerticalOutlined, { size: "xxx-small" }))));
    };
    const dragHandleStyles = (() => {
        if (itemIdBeforeCapture)
            return {
                top: "50%",
                transform: "translateY(-50%)",
            };
        return {
            top: "4px",
        };
    })();
    const ContainerElement = "div";
    /**
     * =================================================
     * NOTE: when clicking on delete button where should
     * the focus go?
     * Options:
     *          1. Move to the next item (if exists)
     *              a. where to ? next item's text area or drag icon or delete button
     *          2. Move to the previous item (if exists)
     *              a. where to ? previous item's text area or drag icon or delete button
     *
     * =================================================
     */
    const dragItem = (React.createElement("div", Object.assign({ id: itemId, className: listItemContainerClasses, ref: (node) => {
            provided.innerRef(node);
            itemRef.current = node;
        } }, provided.draggableProps, { "data-test-id": testId, style: Object.assign(Object.assign({}, provided.draggableProps.style), { paddingBottom: !itemIdBeforeCapture &&
                index === itemList.length - 1 &&
                !showAddAnotherItemButton
                ? "8px"
                : "", height: "auto" }), role: "listitem" }),
        renderDragHandle(),
        React.createElement("div", { className: listItemContentWrapperClasses, style: {
                // to be updated to elevation tokens
                boxShadow: snapshot.isDragging
                    ? "0px 8px 16px 0px rgba(0, 0, 0, 0.10)"
                    : "none",
            } },
            listType === "numberList" ? (React.createElement("div", { className: cx(listIndexClasses) }, index + 1)) : (React.createElement(Checkbox, { size: "medium", onChange: onCheckboxToggle, isChecked: isSelected, testId: testId, disabled: disabled && mode === "view", className: "mt-0.5", dsVersion: "2.0", "aria-labelledby": dndListItemId })),
            React.createElement(ContainerElement
            // try using flex here
            , { 
                // try using flex here
                className: cx("inline-block"), style: { width: "calc(100% - 28px)" }, 
                /**
                 * ContentEditable has some issues with state management
                 * Old state data is getting added to the new state randomly on key press
                 * And on Paste, the old deleted list items were getting added to the new list items
                 *
                 * This is why we are handling onKeyDown and onPaste events in this div
                 *  */
                onKeyDown: onKeyDown, onPaste: onPaste },
                React.createElement(ConditionalWrapper, { condition: mode === "view" && isDisabledTooltipVisible, wrapper: (children) => (React.createElement(Tooltip, { tooltip: disabledTooltip, visible: isDisabledTooltipVisible, overlayInnerStyle: { maxWidth: "320px" }, placement: placement, disabledTooltipStyle: { width: "fit-content" } }, children)) },
                    React.createElement(ContentEditable, { id: dndListItemId, html: itemValue, dir: "auto", className: cx(textAreaClasses, itemIdBeforeCapture ? "dnd-item-text-truncate" : ""), innerRef: textDivRef, onBlur: handleTextAreaBlur, "data-placeholdertext": itemPlaceholder, onFocus: handleTextAreaFocus, onChange: (e) => {
                            onTextChange(e.target.value);
                        }, tabIndex: 0, "data-test-id": getTestId({ testId, appendText: "input" }), disabled: mode === "view", style: { display: "inline-block", width: "100%" } }))),
            showDeleteButton && (React.createElement(IconButton, { icon: React.createElement(DeleteOutlined, null), onClick: onDeleteButtonClick, variant: "neutral", type: "plain", size: "small", className: deleteIconClasses, tabIndex: 0, dsVersion: "2.0", testId: getTestId({ testId, appendText: "delete" }), isCompact: true, "aria-label": "Delete item", "aria-describedby": dndListItemId }))),
        (index !== itemList.length - 1 || showAddAnotherItemButton) && (React.createElement("div", { className: cx(isDraggable && "-ml-8 pl-8"), style: separatorStyles, id: `draggable_id_${itemId}`, "aria-hidden": true }, renderSeparatorWhenDragging && (React.createElement("div", { className: itemSeparatorClasses }))))));
    if (!isDragging)
        return dragItem;
    // render the dragging item in a portal to avoid position: fixed
    // in parent causing the position to get calculated incorrectly
    return ReactDOM.createPortal(dragItem, document.body);
});
DragAndDropListItem.displayName = "DragAndDropListItem";
//# sourceMappingURL=DragAndDropListItem.js.map