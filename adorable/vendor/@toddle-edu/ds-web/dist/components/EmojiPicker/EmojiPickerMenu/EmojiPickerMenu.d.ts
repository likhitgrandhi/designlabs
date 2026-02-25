import React from "react";
import { EmojiData } from "../Utils";
export interface EmojiPickerMenuProps {
    maxEmojiVersion?: number;
    testId?: string;
    excludedEmojis?: string[];
    onEmojiSelect?: (emoji: EmojiData) => void;
}
export declare const EmojiPickerMenu: React.FC<EmojiPickerMenuProps>;
