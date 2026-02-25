import React from "react";
import { DragAndDropListProps } from "../../deprecated/DragAndDropList";
export interface ConfigureColumnsProps extends Omit<DragAndDropListProps, "onValueChange"> {
    title?: string;
    height?: string;
    width?: string;
    onSave?: Function;
    leftControls?: React.ReactElement;
}
export declare function ConfigureColumns({ value, dndKey, testId, paddingY, dragIconStyles, width, height, onSave, leftControls, lang, ...rest }: ConfigureColumnsProps): JSX.Element;
