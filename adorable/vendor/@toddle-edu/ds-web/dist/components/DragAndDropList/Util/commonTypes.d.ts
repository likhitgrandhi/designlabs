import React from "react";
import { DraggableProvided, DraggableStateSnapshot } from "react-beautiful-dnd";
declare type TooltipPlacement = "top" | "bottom" | "left" | "right" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
export interface DragAndDropListItemInterfaceV2 {
    id: string;
    value: any;
    isSelected?: boolean;
    disabled?: boolean;
    disabledTooltip?: string;
}
export interface DragAndDropListPropsV2 {
    value: Array<DragAndDropListItemInterfaceV2>;
    onValueChange: (newValue: Array<DragAndDropListItemInterfaceV2>, action?: {
        action: "create" | "update" | "reorder" | "delete";
    }) => void;
    title?: string;
    subtext?: string;
    suffixIconOne?: React.ReactElement;
    suffixIconTwo?: React.ReactElement;
    addItemText?: string;
    itemPlaceholder?: string;
    dndKey: string;
    listType?: "numberList" | "checklist";
    currentActiveItem?: string;
    testId?: string;
    showAddAnotherItemButton?: boolean;
    showDeleteItemButton?: boolean;
    alwaysShowDragIcon?: boolean;
    mode?: "view" | "edit";
    dragIconStyles?: React.CSSProperties;
    lang?: string;
    onBlur?: (evt: Event) => void;
    canDeleteAllItems?: boolean;
    disableDragForEmptyItem?: boolean;
    placement?: TooltipPlacement;
    label?: string;
    subText?: string;
    labelSuffix?: React.ReactElement;
    showSeparator?: boolean;
    isDraggable?: boolean;
}
export interface DragAndDropListItemPropsV2 {
    item: DragAndDropListItemInterfaceV2;
    provided: DraggableProvided;
    snapshot: DraggableStateSnapshot;
    index: number;
    onChange: (newValue: Array<DragAndDropListItemInterfaceV2>, action?: {
        action: "create" | "update" | "reorder" | "delete";
        id: string;
    }) => void;
    itemList: Array<DragAndDropListItemInterfaceV2>;
    listType?: "numberList" | "checklist";
    itemPlaceholder?: string;
    currentActiveItem?: string;
    setCurrentActiveItem: Function;
    setDraggedItemRef: Function;
    testId?: string;
    showDeleteItemButton?: boolean;
    alwaysShowDragIcon?: boolean;
    mode?: "view" | "edit";
    dragIconStyles?: React.CSSProperties;
    isDragActive?: boolean;
    currentDragDestination?: number;
    currentDraggingElement?: string;
    showAddAnotherItemButton?: boolean;
    onBlur?: (evt: any) => void;
    canDeleteAllItems?: boolean;
    disableDragForEmptyItem?: boolean;
    placement?: TooltipPlacement;
    showSeparator?: boolean;
    isDraggingAbove?: boolean | null;
    currentDraggingIndex?: number;
    isDraggable?: boolean;
}
export {};
