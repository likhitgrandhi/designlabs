import React from "react";
import { EmojiData } from "../../EmojiPicker";
export interface IconProp {
    name: string;
    icon?: React.ReactNode | string;
    isLoading?: boolean;
}
export interface ImageData {
    name: string;
    url: string;
    size?: number;
    mimeType?: string;
}
export declare type PickerDataType = {
    type: "icon";
    icon: {
        name: string;
        icon: React.ReactNode;
    };
    color: string;
} | {
    type: "acronym";
    acronymText: string;
    color: string;
} | {
    type: "image";
    image: ImageData;
} | {
    type: "color";
    color: string;
} | {
    type: "emoji";
    emoji: EmojiData;
};
export declare type CustomIconData = {
    iconName: string;
    processedSvg: string;
};
