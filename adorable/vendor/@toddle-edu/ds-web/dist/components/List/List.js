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
import React, { cloneElement, isValidElement, useEffect, useMemo, useRef, useState, } from "react";
import cx from "classnames";
import { Tooltip } from "../../deprecated/Tooltip";
import { IconButton } from "../../deprecated/Button";
import { Checkbox } from "../../deprecated/Checkbox";
import { RadioButton } from "../../deprecated/RadioButton";
import { DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors, } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy, } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { DotsSixVerticalOutlined } from "@toddle-edu/ds-icons";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { getTestId } from "../../Utils/commonHelpers";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import _ from "lodash";
const WrapperElement = "div";
/**
 * SortableItem Component
 * Renders a single list item with drag-and-drop capabilities, selection controls, and tooltips.
 */
const SortableItem = ({ item, testId, index, onClick, isDraggable = false, showSelection = false, selectionType = "checkbox", selectItemPosition = "left", rowsSelected = [], hasMultilineOptions = false, listItemClassName, handleRowSelection, }) => {
    const { id, isDisabled, prefix, style, subText, suffix, value } = item;
    const titleRef = useRef(null);
    const subtextRef = useRef(null);
    const showTitleTooltip = useTooltipVisibilityObserver({
        elementRef: titleRef,
        dependencies: [value],
    });
    const showSubtextTooltip = useTooltipVisibilityObserver({
        elementRef: subtextRef,
        dependencies: [subText],
    });
    //   Sortable Item Component DnD-Kit
    const { attributes, listeners, isDragging, setNodeRef, transform, transition, over: drop, active: start, activeIndex: startIndex, overIndex: dropIndex, } = useSortable({ id: id });
    const dndStyle = {
        zIndex: isDragging ? 900 : undefined,
        transform: CSS.Translate.toString(transform),
        transition,
    };
    const isSmallerIndex = startIndex > dropIndex;
    const greaterIndexItem = (drop === null || drop === void 0 ? void 0 : drop.id) === id && !isSmallerIndex && (start === null || start === void 0 ? void 0 : start.id) !== (drop === null || drop === void 0 ? void 0 : drop.id);
    const getPreviousDropIndex = () => {
        if (!drop || dropIndex === 0)
            return -1;
        const previousIndex = dropIndex - 1;
        return previousIndex;
    };
    const isCurrentPosition = () => {
        return getPreviousDropIndex() === index && (drop === null || drop === void 0 ? void 0 : drop.id) === (start === null || start === void 0 ? void 0 : start.id);
    };
    const smallerIndexItem = () => {
        return (isSmallerIndex &&
            getPreviousDropIndex() === index &&
            (start === null || start === void 0 ? void 0 : start.id) !== (drop === null || drop === void 0 ? void 0 : drop.id));
    };
    // Check if a row is clickable
    const isRowClickable = onClick && !isDisabled;
    // List Item Container Styles
    const listItemContainerStyles = cx("list-item-container flex justify-between gap-3 px-2 bg-surface-primary-enabled text-body keyboard-focus-ring", {
        "hover:bg-surface-primary-hover": isRowClickable,
    }, {
        "cursor-pointer": isRowClickable,
        "border-b-1 border-secondary": !greaterIndexItem && !isCurrentPosition() && !smallerIndexItem(),
        "text-primary": !isDisabled,
        "text-disabled cursor-not-allowed": isDisabled,
        "rounded-1 shadow-3-bottom": isDragging,
        "border-b-1 border-active": greaterIndexItem || smallerIndexItem() || isCurrentPosition(),
    }, listItemClassName);
    // Restricting the padding of the list item container to be modified by the devs
    const containerCssStyles = Object.assign(Object.assign({}, style), { paddingTop: "8px", paddingBottom: "8px" });
    // Text Styles
    const textStyles = cx({ truncate: !hasMultilineOptions });
    const subtextStyles = cx("text-body-s", {
        "text-secondary": !isDisabled,
        truncate: !hasMultilineOptions,
    });
    const itemId = useMemo(() => _.uniqueId("list-item-"), []);
    const renderListItemValue = () => {
        var _a, _b;
        const { value, subText } = item;
        const valueText = typeof value === "number" ? value.toString() : value;
        const subtext = subText;
        // Return custom element if value is a React Element
        if (React.isValidElement(value))
            return cloneElement(value, {
                id: (_b = (_a = value === null || value === void 0 ? void 0 : value.props) === null || _a === void 0 ? void 0 : _a.id) !== null && _b !== void 0 ? _b : itemId,
            });
        return (React.createElement("div", { className: "flex flex-col w-full max-w-full min-w-0" },
            value && (React.createElement(Tooltip, { dsVersion: "2.0", visible: showTitleTooltip, tooltip: valueText, overlayInnerStyle: { maxWidth: "320px" } },
                React.createElement("div", { id: itemId, ref: titleRef, className: textStyles }, value))),
            subText && (React.createElement(Tooltip, { dsVersion: "2.0", visible: showSubtextTooltip, tooltip: subtext, overlayInnerStyle: { maxWidth: "320px" } },
                React.createElement("div", { ref: subtextRef, className: subtextStyles }, subText)))));
    };
    // Render Checkbox
    const renderCheckbox = () => {
        return (React.createElement(Checkbox, { testId: testId, dsVersion: "2.0", size: "medium", disabled: isDisabled, isChecked: rowsSelected === null || rowsSelected === void 0 ? void 0 : rowsSelected.includes(id), onClick: (e) => handleRowSelection(id, e), "aria-labelledby": itemId }));
    };
    // Render Radio Button
    const renderRadioButton = () => {
        return (React.createElement(RadioButton, { testId: testId, dsVersion: "2.0", size: "medium", checked: rowsSelected === null || rowsSelected === void 0 ? void 0 : rowsSelected.includes(id), onClick: (e) => handleRowSelection(id, e), disabled: isDisabled, "aria-labelledby": itemId }));
    };
    const selectionElement = () => {
        if (!showSelection)
            return;
        return selectionType === "checkbox"
            ? renderCheckbox()
            : renderRadioButton();
    };
    const renderPrefix = () => {
        if (!isValidElement(prefix))
            return;
        const prefixIcon = prefix;
        if (prefixIcon.type.displayName === "Avatar")
            return React.cloneElement(prefixIcon, {
                size: "medium",
            });
        if (prefixIcon.type === "img") {
            return React.cloneElement(prefixIcon, {
                className: `${prefixIcon.props.className} h-9 w-9`,
            });
        }
        return prefixIcon;
    };
    const getTabIndex = () => {
        if (!isRowClickable)
            return;
        return 0;
    };
    const getItemRole = () => {
        return "listitem";
    };
    const isSelectionAtRight = selectItemPosition === "right";
    const isSuffixOrSelectionAtRightPresent = suffix || (showSelection && isSelectionAtRight);
    const getDragButtonAriaLabel = () => {
        const itemText = typeof value === "string" ? value : "item";
        return `Drag ${itemText} to reorder`;
    };
    return (React.createElement(WrapperElement, { ref: setNodeRef, style: Object.assign(Object.assign({}, dndStyle), containerCssStyles), key: id, id: id, role: getItemRole(), "aria-disabled": isDisabled, tabIndex: getTabIndex(), onKeyDown: (e) => {
            if (e.key === "Enter" && isRowClickable) {
                onClick === null || onClick === void 0 ? void 0 : onClick(id, e);
                e.stopPropagation();
            }
        }, className: listItemContainerStyles, onClick: (event) => isRowClickable && (onClick === null || onClick === void 0 ? void 0 : onClick(id, event)), "data-test-id": testId, "aria-labelledby": itemId },
        React.createElement("div", { className: "flex items-center gap-3 w-full max-w-full min-w-0" },
            isDraggable && (React.createElement(IconButton, Object.assign({}, attributes, listeners, { className: isDragging ? "cursor-grabbing" : "cursor-grab", size: "small", dsVersion: "2.0", variant: "neutral", type: "plain", testId: `${testId}-list-${item === null || item === void 0 ? void 0 : item.id}-dragButton`, icon: React.createElement(DotsSixVerticalOutlined, null), "aria-label": getDragButtonAriaLabel() }))),
            selectItemPosition === "left" && selectionElement(),
            prefix && React.createElement("div", { className: "flex flex-shrink-0" }, renderPrefix()),
            renderListItemValue()),
        isSuffixOrSelectionAtRightPresent && (React.createElement("div", { className: "flex flex-shrink-0 items-center gap-3" },
            suffix,
            isSelectionAtRight && selectionElement()))));
};
export const List = (props) => {
    const { data, isDraggable = false, showSelection = false, selectItemPosition = "left", selectionType = "checkbox", rowsSelected = [], hasMultilineOptions = false, onChange = () => { }, onRowSelection = () => { }, onDragEnd = () => { }, testId, listItemClassName, containerRef = null, shouldStopCheckboxPropagation = true, onClick } = props, rest = __rest(props, ["data", "isDraggable", "showSelection", "selectItemPosition", "selectionType", "rowsSelected", "hasMultilineOptions", "onChange", "onRowSelection", "onDragEnd", "testId", "listItemClassName", "containerRef", "shouldStopCheckboxPropagation", "onClick"]);
    const [listData, setListData] = useState(data);
    /**
     * Required
     * This hook updates the listData when the data prop changes
     */
    useEffect(() => {
        setListData(data);
    }, [data]);
    /**
     * Handles the selection of a row in the list.
     * @param {string} id - The id of the row to be selected.
     */
    const handleRowSelection = (id, event) => {
        // Preventing the onClick event from firing when the selection element is clicked
        if (shouldStopCheckboxPropagation) {
            event.stopPropagation();
        }
        if (selectionType === "radio") {
            onRowSelection([id]);
            return;
        }
        const isRowSelected = rowsSelected === null || rowsSelected === void 0 ? void 0 : rowsSelected.includes(id);
        const newSelection = isRowSelected
            ? rowsSelected.filter((rowId) => rowId !== id)
            : [...(rowsSelected || []), id];
        onRowSelection(newSelection);
    };
    const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, {
        coordinateGetter: sortableKeyboardCoordinates,
    }));
    const handleDragEnd = (event) => {
        /**
         * event comes from @dnd-kit/core.
         * The active item is the item that is being dragged
         * The over item is the item that is being dragged over
         */
        const { active, over } = event;
        onDragEnd(event);
        setListData((prevListData) => {
            if (over && active.id !== over.id) {
                const oldIndex = prevListData.findIndex((item) => item.id === active.id);
                const newIndex = prevListData.findIndex((item) => item.id === over.id);
                const movedArray = arrayMove(prevListData, oldIndex, newIndex);
                onChange(movedArray);
                return movedArray;
            }
            return prevListData;
        });
    };
    return (React.createElement(DndContext, Object.assign({ modifiers: [restrictToVerticalAxis], sensors: sensors, onDragEnd: handleDragEnd }, rest),
        React.createElement("ul", { "data-ds-version": "2.0", ref: containerRef, className: "flex flex-col w-full unstyled-list" },
            React.createElement(SortableContext, { strategy: verticalListSortingStrategy, items: listData.map((item) => item.id) }, listData.map((item, index) => (React.createElement(SortableItem, { index: index, key: item.id, item: item, testId: getTestId({
                    testId,
                    appendText: `list-item-${item.id}`,
                }), onClick: onClick, isDraggable: isDraggable, showSelection: showSelection, selectionType: selectionType, selectItemPosition: selectItemPosition, rowsSelected: rowsSelected, hasMultilineOptions: hasMultilineOptions, listItemClassName: listItemClassName, handleRowSelection: handleRowSelection })))))));
};
//# sourceMappingURL=List.js.map