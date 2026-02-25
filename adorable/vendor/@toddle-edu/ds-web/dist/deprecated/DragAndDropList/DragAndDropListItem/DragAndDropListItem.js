import React, { useEffect, useRef, memo, useState, useMemo } from "react";
import cx from "classnames";
import { Checkbox } from "../../Checkbox";
import { DeleteOutlined, DotsSixVerticalOutlined } from "@toddle-edu/ds-icons";
import { Tooltip } from "../../Tooltip";
import { IconButton } from "../../Button/IconButton";
import { setEndOfContenteditable, getTestId, ConditionalWrapper, } from "../../../Utils/commonHelpers";
import ContentEditable from "react-contenteditable";
export const DragAndDropListItem = memo(({ item, provided, index, snapshot, onChange, itemList, listType, itemPlaceholder, currentActiveItem, onEnterPress, setCurrentActiveItem, testId, showDeleteItemButton = true, alwaysShowDragIcon = false, mode = "edit", dragIconStyles = {}, setDraggedItemRef, size = "large", paddingY, isDragActive, currentDragDestination, currentDraggingElement, showAddAnotherItemButton, onBlur, canDeleteAllItems, disableDragForEmptyItem, placement, }) => {
    const itemRef = useRef(null);
    const isItemActive = currentActiveItem === item.id;
    const textDivRef = useRef(null);
    const [inputInFocus, setInputInFocus] = useState(false);
    const dndListItemId = useMemo(() => `dndListItem-${item.id}`, [item.id]);
    useEffect(() => {
        var _a, _b, _c;
        if (snapshot.isDragging) {
            (_a = textDivRef.current) === null || _a === void 0 ? void 0 : _a.blur();
        }
        else if (isItemActive) {
            (_b = textDivRef.current) === null || _b === void 0 ? void 0 : _b.focus();
        }
        else {
            (_c = textDivRef.current) === null || _c === void 0 ? void 0 : _c.blur();
        }
    }, [snapshot.isDragging, currentActiveItem]);
    const itemIdBeforeCapture = item.id === currentDraggingElement;
    const isDisabledTooltipVisible = !!item.disabled && !!item.disabledTooltip;
    const onTextChange = (value) => {
        // space in value passed by content editable is of form &nbsp; non breaking space
        // so here we are replacing each &nbsp; character with a regular space ' ';
        let filteredValue = value.replace(/&nbsp;/g, " ");
        // Check if the value is empty or only contains <br> tags
        if (!filteredValue || filteredValue.trim() === "<br>") {
            filteredValue = "";
        }
        const updatedItemValue = Object.assign(Object.assign({}, item), { value: filteredValue });
        const updatedItemList = itemList.map((listItem) => item.id === listItem.id ? updatedItemValue : listItem);
        onChange(updatedItemList, { action: "update", id: item.id });
    };
    const onKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
        }
    };
    const onCheckboxToggle = () => {
        const updatedItemList = itemList.map((listItem) => listItem.id === item.id
            ? Object.assign(Object.assign({}, item), { isSelected: !item.isSelected }) : listItem);
        onChange(updatedItemList);
    };
    const onDeleteButtonClick = () => {
        // delete only if there is more than one item in the list
        if (itemList.length === 1 && !canDeleteAllItems) {
            return;
        }
        const updatedItemList = itemList.filter((listItem) => listItem.id !== item.id);
        onChange(updatedItemList, { action: "delete", id: item.id });
    };
    const onPaste = (e) => {
        e.preventDefault();
        let text = e.clipboardData.getData("text/plain");
        document.execCommand("insertText", false, text);
    };
    const listItemContainerClasses = cx("pl-8 -ml-8 relative group dnd-item-container bg-surfaceWhite", snapshot.isDragging
        ? "border border-borderSubtle max-h-fit rounded-1 draggable-item-container m-0"
        : "", itemIdBeforeCapture ? "p-2 rounded-1" : "", "focus-visible:outline-offset-[-1px]", "keyboard-focus-ring");
    const listItemContentWrapperClasses = cx("flex py-1 pr-4 items-start break-words", snapshot.isDragging ? "p-1" : "");
    const listIndexClasses = cx(size === "large" ? "w-6 h-6" : "w-5 h-5 m-0.5", "rounded-full text-body-3 flex items-center justify-center shrink-0", item.disabled && mode === "view"
        ? "text-disabled bg-surface-primary-disabled"
        : "text-iconOn bg-surfaceDark");
    const deleteIconClasses = cx("delete-button", {
        visible: isItemActive,
    }, snapshot.isDragging ? "visible " : "invisible", currentDraggingElement !== "-1"
        ? currentDraggingElement !== item.id
            ? "group-hover:invisible"
            : ""
        : "group-hover:visible", "group-focus:visible group-focus-within:visible");
    const dragIconClasses = cx(listType !== "numberList" ? "mt-0.25" : "mt-0", "p-0.5 absolute", currentDraggingElement !== "-1"
        ? currentDraggingElement !== item.id
            ? "group-hover:invisible"
            : ""
        : "group-hover:visible", snapshot.isDragging || alwaysShowDragIcon ? "visible" : "invisible", "group-focus:visible group-focus-within:visible", "focus:flex focus:rounded-1 focus-visible:outline-offset-[-1px]", "keyboard-focus-ring");
    const textAreaClasses = cx(size === "large" ? "text-body-1" : "text-body-2", "border-none bg-surfaceWhite ml-1.5 mt-0.5 focus:outline-none resize-none", "flex-1 placeholder-textPlaceholder dnd-item-text", mode === "view" ? "cursor-default" : "cursor-text", item.disabled && mode === "view"
        ? "text-disabled w-fit"
        : "text-textDefault");
    const medium2ButtonStyles = {
        height: "24px",
        width: "24px",
        padding: "2px",
    };
    const itemSeparatorClasses = cx("h-0.25 bg-borderSubtle", {
        "bg-borderDark": isDragActive && currentDragDestination === index,
    });
    const separatorStyles = {
        paddingTop: itemIdBeforeCapture ? "0px" : paddingY,
        paddingBottom: itemIdBeforeCapture ? "0px" : paddingY,
        display: snapshot.isDragging ? "none" : "block",
    };
    const showDeleteButton = showDeleteItemButton &&
        mode === "edit" &&
        !snapshot.isDragging &&
        (itemList.length !== 1 || canDeleteAllItems);
    const renderDragIcon = itemList.length !== 1 &&
        (!disableDragForEmptyItem
            ? true
            : (item.value && !inputInFocus) || index !== itemList.length - 1);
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
    return (React.createElement("div", Object.assign({ id: item.id, className: listItemContainerClasses, ref: (node) => {
            provided.innerRef(node);
            itemRef.current = node;
        } }, provided.draggableProps, { tabIndex: 0, "data-test-id": testId, style: Object.assign(Object.assign({}, provided.draggableProps.style), { opacity: snapshot.isDragging ? "0.8" : "1", paddingBottom: !itemIdBeforeCapture &&
                index === itemList.length - 1 &&
                !showAddAnotherItemButton
                ? paddingY
                : "" }) }),
        React.createElement("div", { className: listItemContentWrapperClasses },
            React.createElement("span", Object.assign({ className: dragIconClasses, style: {
                    margin: itemIdBeforeCapture ? "10px 4px" : "",
                    top: listType === "numberList" ? "2px " : "1px",
                    left: 4,
                }, tabIndex: renderDragIcon ? 0 : -1, onKeyDown: handleKeyDownOnDragIcon }, (renderDragIcon && provided.dragHandleProps)), renderDragIcon && (React.createElement(IconButton, { className: "cursor-grab", variant: "plain", size: "medium", style: medium2ButtonStyles, icon: React.createElement(DotsSixVerticalOutlined, null), isActivated: snapshot.isDragging, tabIndex: -1 }))),
            listType === "numberList" ? (React.createElement("div", { className: cx(listIndexClasses) }, index + 1)) : (React.createElement("div", { className: "p-0.5" },
                React.createElement(Checkbox, { size: "xx-small", onChange: onCheckboxToggle, isChecked: item.isSelected, testId: testId, disabled: item.disabled && mode === "view", "aria-labelledby": dndListItemId }))),
            React.createElement("div", { className: cx("inline-block"), style: { width: "calc(100% - 52px)" } },
                React.createElement(ConditionalWrapper, { condition: mode === "view" && isDisabledTooltipVisible, wrapper: (children) => (React.createElement(Tooltip, { tooltip: item.disabledTooltip, visible: isDisabledTooltipVisible, overlayInnerStyle: { maxWidth: "320px" }, placement: placement, disabledTooltipStyle: { width: "fit-content" } }, children)) },
                    React.createElement(ContentEditable, { id: dndListItemId, html: item.value, dir: "auto", className: cx(textAreaClasses, itemIdBeforeCapture ? "dnd-item-text-truncate" : ""), innerRef: textDivRef, onBlur: (evt) => {
                            setInputInFocus === null || setInputInFocus === void 0 ? void 0 : setInputInFocus(false);
                            onBlur === null || onBlur === void 0 ? void 0 : onBlur(evt);
                            setCurrentActiveItem(null);
                        }, "data-placeholdertext": itemPlaceholder, onFocus: () => {
                            if (!item.value && index === itemList.length - 1) {
                                setInputInFocus === null || setInputInFocus === void 0 ? void 0 : setInputInFocus(true);
                            }
                            setCurrentActiveItem(item.id);
                            const textAreaElement = textDivRef.current;
                            setEndOfContenteditable(textAreaElement);
                        }, onKeyDown: onKeyDown, onChange: (e) => onTextChange(e.target.value), tabIndex: 0, "data-test-id": getTestId({ testId, appendText: "input" }), onPaste: onPaste, disabled: mode === "view", style: { display: "inline-block", width: "100%" } }))),
            showDeleteButton && (React.createElement(IconButton, { icon: React.createElement(DeleteOutlined, null), onClick: onDeleteButtonClick, variant: "plain", size: "medium", className: deleteIconClasses, tabIndex: 0, style: Object.assign(Object.assign({}, medium2ButtonStyles), { padding: `${listType === "numberList" && size === "large" ? "2px" : "0px"}` }), testId: getTestId({ testId, appendText: "delete" }) }))),
        (index !== itemList.length - 1 || showAddAnotherItemButton) && (React.createElement("div", { className: "bg-white -ml-8 pl-8", style: separatorStyles, id: `draggable_id_${item.id}` },
            React.createElement("div", { className: itemSeparatorClasses })))));
});
DragAndDropListItem.displayName = "DragAndDropListItem";
//# sourceMappingURL=DragAndDropListItem.js.map