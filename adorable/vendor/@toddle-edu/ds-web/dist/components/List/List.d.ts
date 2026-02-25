import React from "react";
import { DndContextProps } from "@dnd-kit/core";
export interface ListItemProps {
    id: string;
    value?: React.ReactElement | string | number;
    subText?: string;
    prefix?: React.ReactElement;
    suffix?: React.ReactElement;
    isDisabled?: boolean;
    style?: React.CSSProperties;
}
export interface ListProps extends DndContextProps {
    data: Array<ListItemProps>;
    isDraggable?: boolean;
    showSelection?: boolean;
    selectionType?: "checkbox" | "radio";
    selectItemPosition?: "left" | "right";
    rowsSelected?: Array<string | number>;
    hasMultilineOptions?: boolean;
    containerRef?: React.RefObject<HTMLUListElement>;
    onClick?: (id: string, event: React.MouseEvent | React.KeyboardEvent) => void;
    onChange?: (newValue: Array<ListItemProps>) => void;
    onRowSelection?: (value: Array<string | number>) => void;
    listItemClassName?: string;
    shouldStopCheckboxPropagation?: boolean;
    testId?: string;
}
export declare const List: (props: ListProps) => JSX.Element;
