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
import { Button } from "../Button";
import { DragAndDropListItem } from "./DragAndDropListItem";
import { AddCircleOutlined } from "@toddle-edu/ds-icons";
import { nanoid } from "nanoid";
import { getTestId, splitLegacyProps } from "../../Utils/commonHelpers";
import { useDSContext, useTranslation } from "../../Utils/DSContext";
import { DragAndDropListV2, getNewItem, reorderList, } from "../../components/DragAndDropList";
function DragAndDropList(_a) {
    var { value, dndKey = nanoid(), onValueChange, listType = "numberList", testId, showAddAnotherItemButton = true, showDeleteItemButton = true, alwaysShowDragIcon = false, mode = "edit", paddingY, dragIconStyles = {}, size = "large", lang, onBlur, canDeleteAllItems = false, disableDragForEmptyItem = false, placement = "right" } = _a, rest = __rest(_a, ["value", "dndKey", "onValueChange", "listType", "testId", "showAddAnotherItemButton", "showDeleteItemButton", "alwaysShowDragIcon", "mode", "paddingY", "dragIconStyles", "size", "lang", "onBlur", "canDeleteAllItems", "disableDragForEmptyItem", "placement"]);
    const t = useTranslation(lang);
    const { addItemText = t("add_another"), itemPlaceholder = t("type_here") } = rest;
    const [dndId] = useState(dndKey);
    const [currentActiveItem, setCurrentActiveItem] = useState();
    const [currentDragDestination, setCurrentDragDestination] = useState(0);
    const [isDragActive, setIsDragActive] = useState(false);
    const [currentDraggingElement, setCurrentDraggingElement] = useState("-1");
    const [draggedItemRef, setDraggedItemRef] = useState(null);
    const shouldRestrictAddButton = value.length > 0 && value[value.length - 1].value === "";
    const onDragEnd = (result) => {
        var _a, _b;
        if (draggedItemRef) {
            draggedItemRef.focus();
            setDraggedItemRef(null);
        }
        setCurrentDragDestination(0);
        setCurrentDraggingElement("-1");
        setIsDragActive(false);
        if (shouldRestrictAddButton &&
            ((_a = result.destination) === null || _a === void 0 ? void 0 : _a.index) === value.length - 1 &&
            disableDragForEmptyItem)
            return;
        if (result.destination &&
            result.source.index !== result.destination.index) {
            const updatedValues = reorderList(value, result.source.index, ((_b = result.destination) === null || _b === void 0 ? void 0 : _b.index) || 0);
            onValueChange(updatedValues, { action: "reorder" });
        }
    };
    const addNewItem = (shouldSetCurrentItem = true) => {
        if (shouldRestrictAddButton)
            return;
        const newItem = getNewItem();
        const updatedItemList = [...value, newItem];
        onValueChange(updatedItemList, { action: "create" });
        if (shouldSetCurrentItem)
            setCurrentActiveItem(newItem.id);
    };
    const onEnterPress = () => {
        const currentActiveItemIndex = value.findIndex((item) => item.id === currentActiveItem);
        if (currentActiveItemIndex === value.length - 1) {
            addNewItem();
        }
        else {
            setCurrentActiveItem(value[currentActiveItemIndex + 1].id);
        }
    };
    const onDragUpdate = (dragObject) => {
        var _a;
        if (!dragObject.destination)
            setCurrentDragDestination(0);
        dragObject.destination &&
            setCurrentDragDestination((_a = dragObject === null || dragObject === void 0 ? void 0 : dragObject.destination) === null || _a === void 0 ? void 0 : _a.index);
        setIsDragActive(true);
    };
    const handleOnBeforeCapture = (beforeCapture) => {
        const { draggableId } = beforeCapture;
        setCurrentActiveItem(undefined);
        setCurrentDraggingElement(draggableId);
    };
    const separatorPadding = paddingY
        ? paddingY
        : size === "large"
            ? "16px"
            : "12px";
    return (React.createElement("div", { "data-ds-version": "1.0", className: "w-full droppable-wrapper" },
        dndId && (React.createElement(DragDropContext, { onDragEnd: onDragEnd, onDragUpdate: onDragUpdate, onBeforeCapture: handleOnBeforeCapture },
            React.createElement(Droppable, { droppableId: dndId }, (provided) => (React.createElement("div", Object.assign({}, provided.droppableProps, { ref: provided.innerRef }),
                value.map((item, index) => (React.createElement(Draggable, { key: item.id, draggableId: item.id, index: index }, (provided, draggableSnapshot) => {
                    return (React.createElement(DragAndDropListItem, { item: item, provided: provided, index: index, snapshot: draggableSnapshot, onChange: onValueChange, itemList: value, listType: listType, itemPlaceholder: itemPlaceholder, currentActiveItem: currentActiveItem, onEnterPress: onEnterPress, setCurrentActiveItem: setCurrentActiveItem, testId: getTestId({
                            testId,
                            appendText: `dnd-item-${item.id}`,
                        }), setDraggedItemRef: setDraggedItemRef, showDeleteItemButton: showDeleteItemButton, alwaysShowDragIcon: alwaysShowDragIcon, mode: mode, paddingY: separatorPadding, dragIconStyles: dragIconStyles, size: size, isDragActive: isDragActive, currentDragDestination: currentDragDestination, currentDraggingElement: currentDraggingElement, showAddAnotherItemButton: showAddAnotherItemButton && mode === "edit", onBlur: onBlur, canDeleteAllItems: canDeleteAllItems, disableDragForEmptyItem: disableDragForEmptyItem, placement: placement }));
                }))),
                provided.placeholder))))),
        showAddAnotherItemButton && mode === "edit" && (React.createElement("div", null,
            React.createElement("div", { className: "bg-white -ml-8 pl-8" },
                React.createElement(Button, { size: size, variant: "inline-progressive", disabled: shouldRestrictAddButton, icon: React.createElement(AddCircleOutlined, { size: "xx-small" }), onClick: (e) => addNewItem(), testId: getTestId({ testId, appendText: "dnd-add-item" }) }, addItemText))))));
}
const DragAndDropSelector = (props) => {
    var _a;
    const { dsVersion: contextDsVersion } = useDSContext();
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0")
        return (React.createElement(DragAndDropListV2, Object.assign({}, propsWithoutLegacy)));
    return (React.createElement(DragAndDropList, Object.assign({}, propsWithoutLegacy, legacyProps)));
};
DragAndDropSelector.displayName = "DragAndDropList";
export { DragAndDropSelector as DragAndDropList };
//# sourceMappingURL=DragAndDropList.js.map