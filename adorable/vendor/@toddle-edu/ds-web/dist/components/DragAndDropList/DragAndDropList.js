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
import React, { useState } from "react";
import { Draggable, Droppable, DragDropContext, } from "react-beautiful-dnd";
import { Button } from "../../deprecated/Button";
import { DragAndDropListItem } from "./DragAndDropListItem";
import { AddCircleOutlined } from "@toddle-edu/ds-icons";
import { getNewItem, reorderList } from "./Util/commonHelpers";
import { nanoid } from "nanoid";
import { getTestId } from "../../Utils/commonHelpers";
import { useTranslation } from "../../Utils/DSContext";
import { Label } from "../Label";
export function DragAndDropListV2(_a) {
    var { value, dndKey = nanoid(), onValueChange, listType = "numberList", testId, showAddAnotherItemButton = true, showDeleteItemButton = true, alwaysShowDragIcon = false, mode = "edit", dragIconStyles = {}, lang, onBlur, canDeleteAllItems = false, disableDragForEmptyItem = false, placement = "right", label = "", subText = "", labelSuffix, showSeparator = true, isDraggable = true } = _a, rest = __rest(_a, ["value", "dndKey", "onValueChange", "listType", "testId", "showAddAnotherItemButton", "showDeleteItemButton", "alwaysShowDragIcon", "mode", "dragIconStyles", "lang", "onBlur", "canDeleteAllItems", "disableDragForEmptyItem", "placement", "label", "subText", "labelSuffix", "showSeparator", "isDraggable"]);
    const t = useTranslation(lang);
    const { addItemText = t("add_another"), itemPlaceholder = t("type_here") } = rest;
    const [dndId] = useState(dndKey);
    const [currentActiveItem, setCurrentActiveItem] = useState();
    const [isDragActive, setIsDragActive] = useState(false);
    const [currentDraggingElement, setCurrentDraggingElement] = useState("-1");
    const [draggedItemRef, setDraggedItemRef] = useState(null);
    const [dragDirection, setDragDirection] = useState("none");
    const [currentDragDestination, setCurrentDragDestination] = useState(0);
    const [previousDragDestination, setPreviousDragDestination] = useState(null);
    const [currentDraggingIndex, setCurrentDraggingIndex] = useState(-1);
    const onDragStart = (result) => {
        if (result.source)
            setCurrentDraggingIndex(result.source.index);
        setIsDragActive(true);
        setCurrentDragDestination(result.source.index);
    };
    const onDragEnd = (result) => {
        var _a, _b;
        setPreviousDragDestination(null);
        setDragDirection("none");
        setCurrentDraggingIndex(-1);
        if (draggedItemRef) {
            draggedItemRef.focus();
            setDraggedItemRef(null);
        }
        setCurrentDragDestination(0);
        setCurrentDraggingElement("-1");
        setIsDragActive(false);
        if (((_a = result.destination) === null || _a === void 0 ? void 0 : _a.index) === value.length - 1 &&
            disableDragForEmptyItem)
            return;
        if (result.destination &&
            result.source.index !== result.destination.index) {
            const updatedValues = reorderList(value, result.source.index, ((_b = result.destination) === null || _b === void 0 ? void 0 : _b.index) || 0);
            onValueChange(updatedValues, { action: "reorder" });
        }
    };
    const addNewItem = (shouldSetCurrentItem = true) => {
        const newItem = getNewItem();
        const updatedItemList = [...value, newItem];
        onValueChange(updatedItemList, { action: "create" });
        if (shouldSetCurrentItem)
            setCurrentActiveItem(newItem.id);
    };
    const onDragUpdate = (dragObject) => {
        if (!dragObject.destination)
            setCurrentDragDestination(0);
        let updatedDragDestination = currentDragDestination;
        if (dragObject.destination) {
            //check which direction the dragging is occuring and update the isDraggingAbove state
            updatedDragDestination = dragObject.destination.index;
            setDragDirection(() => {
                if (updatedDragDestination === currentDraggingIndex)
                    return "none";
                else if (!previousDragDestination)
                    return updatedDragDestination < dragObject.source.index
                        ? "up"
                        : "down";
                return "down";
            });
        }
        setCurrentDragDestination(updatedDragDestination);
    };
    const handleOnBeforeCapture = (beforeCapture) => {
        const { draggableId } = beforeCapture;
        setCurrentActiveItem(undefined);
        setCurrentDraggingElement(draggableId);
    };
    return (React.createElement("div", { "data-ds-version": "2.0", className: "flex flex-col gap-2 w-full droppable-wrapper" },
        React.createElement(Label, { label: label, subText: subText, suffix: labelSuffix }),
        dndId && (React.createElement(DragDropContext, { onDragStart: onDragStart, onDragEnd: onDragEnd, onDragUpdate: onDragUpdate, onBeforeCapture: handleOnBeforeCapture },
            React.createElement(Droppable, { droppableId: dndId }, (provided) => (React.createElement("div", Object.assign({}, provided.droppableProps, { ref: provided.innerRef, className: "flex flex-col gap-2", "aria-label": "draggable", role: "list" }),
                value.map((item, index) => (React.createElement(Draggable, { isDragDisabled: !isDraggable, key: item.id, draggableId: item.id, index: index }, (provided, draggableSnapshot) => {
                    return (React.createElement(DragAndDropListItem, { item: item, provided: provided, index: index, snapshot: draggableSnapshot, onChange: onValueChange, itemList: value, listType: listType, itemPlaceholder: itemPlaceholder, currentActiveItem: currentActiveItem, setCurrentActiveItem: setCurrentActiveItem, testId: getTestId({
                            testId,
                            appendText: `dnd-item-${item.id}`,
                        }), setDraggedItemRef: setDraggedItemRef, showDeleteItemButton: showDeleteItemButton, alwaysShowDragIcon: alwaysShowDragIcon, mode: mode, dragIconStyles: dragIconStyles, isDragActive: isDragActive, currentDragDestination: currentDragDestination, currentDraggingElement: currentDraggingElement, showAddAnotherItemButton: showAddAnotherItemButton && mode === "edit", onBlur: onBlur, canDeleteAllItems: canDeleteAllItems, disableDragForEmptyItem: disableDragForEmptyItem, placement: placement, showSeparator: showSeparator, 
                        // dragDirection="none" makes sure that when an item is
                        // moved around and then back to the original position
                        // it should show active border above the original position
                        isDraggingAbove: dragDirection === "up" || dragDirection === "none", currentDraggingIndex: currentDraggingIndex, isDraggable: isDraggable }));
                }))),
                provided.placeholder))))),
        showAddAnotherItemButton && mode === "edit" && (React.createElement("div", null,
            React.createElement("div", { className: "-ml-8 pl-8" },
                React.createElement(Button, { size: "medium", variant: "progressive", type: "inline", dsVersion: "2.0", icon: React.createElement(AddCircleOutlined, null), onClick: () => addNewItem(), testId: getTestId({ testId, appendText: "dnd-add-item" }), className: "no-underline ml-0.5" }, addItemText))))));
}
//# sourceMappingURL=DragAndDropList.js.map