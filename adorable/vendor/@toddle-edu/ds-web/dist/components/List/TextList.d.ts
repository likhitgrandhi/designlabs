import { ReactElement } from "react";
declare type TextListType = "ordered" | "unordered";
export interface TextListItemProps {
    key: string;
    value?: string;
    children?: string[];
    fontWeight?: "normal" | "bold";
    fontColor?: "primary" | "secondary";
}
export interface TextListProps {
    data: TextListItemProps[];
    rootKey?: string;
    listMarkers?: string[];
    indentation?: number;
    type?: TextListType;
    label?: string;
    subText?: string;
    labelSuffix?: ReactElement;
}
declare const TextList: ({ data, rootKey, listMarkers, indentation, type, label, labelSuffix, subText, }: TextListProps) => JSX.Element | null;
export { TextList };
