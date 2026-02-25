import React from "react";
import type { AttachmentPropsV2 } from "../types";
interface MediaCardContainerPropsV2 {
    id: string;
    inputRef: React.RefObject<HTMLTextAreaElement>;
    attachments: AttachmentPropsV2[];
    handleLeftClick: () => void;
    handleRightClick: () => void;
    onDeleteClick: (name: string) => void;
    onClickMediaCard: (card: AttachmentPropsV2) => void;
    testId?: string;
}
export declare type MediaCardContainerV2RefType = {
    scrollRight: () => void;
    scrollLeft: () => void;
};
export declare const MediaCardContainerV2: React.ForwardRefExoticComponent<MediaCardContainerPropsV2 & React.RefAttributes<MediaCardContainerV2RefType>>;
export {};
