import React from "react";
import { DraggableProvided, DraggableStateSnapshot } from "react-beautiful-dnd";
import { Extends, SizeType } from "../../../Utils/commonTypes";
declare type TooltipPlacement = "top" | "bottom" | "left" | "right" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
export interface DragAndDropListItemInterface {
    id: string;
    value: any;
    isSelected?: boolean;
    disabled?: boolean;
    disabledTooltip?: string;
}
export interface DragAndDropListProps {
    value: Array<DragAndDropListItemInterface>;
    onValueChange: (newValue: Array<DragAndDropListItemInterface>, action?: {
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
    paddingY?: string;
    dragIconStyles?: React.CSSProperties;
    size?: Extends<SizeType, "large" | "medium">;
    lang?: string;
    onBlur?: (evt: Event) => void;
    canDeleteAllItems?: boolean;
    disableDragForEmptyItem?: boolean;
    placement?: TooltipPlacement;
}
export interface DragAndDropListItemProps {
    item: DragAndDropListItemInterface;
    provided: DraggableProvided;
    snapshot: DraggableStateSnapshot;
    index: number;
    onChange: (newValue: Array<DragAndDropListItemInterface>, action?: {
        action: "create" | "update" | "reorder" | "delete";
        id: string;
    }) => void;
    itemList: Array<DragAndDropListItemInterface>;
    listType?: "numberList" | "checklist";
    itemPlaceholder?: string;
    currentActiveItem?: string;
    onEnterPress: Function;
    setCurrentActiveItem: Function;
    setDraggedItemRef: Function;
    testId?: string;
    showDeleteItemButton?: boolean;
    alwaysShowDragIcon?: boolean;
    mode?: "view" | "edit";
    paddingY?: string;
    dragIconStyles?: React.CSSProperties;
    size?: Extends<SizeType, "large" | "medium">;
    isDragActive?: boolean;
    currentDragDestination?: number;
    currentDraggingElement?: string;
    showAddAnotherItemButton?: boolean;
    onBlur?: (evt: any) => void;
    canDeleteAllItems?: boolean;
    disableDragForEmptyItem?: boolean;
    placement?: TooltipPlacement;
}
export {};
