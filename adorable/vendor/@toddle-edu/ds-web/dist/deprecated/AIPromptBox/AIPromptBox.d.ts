import React from "react";
import { OptionInterface } from "../Dropdown";
export interface AIPromptBoxProps {
    isStreaming?: boolean;
    textContent?: React.ReactElement | string;
    placeholder?: string;
    preText?: string;
    menuOptions: Array<OptionInterface>;
    aiVoiceComponent?: React.ReactElement;
    textStyles?: React.CSSProperties;
    onOptionClick: (value: OptionInterface) => void;
    onClickOutside?: (value: boolean) => void;
    onChange?: (value: string) => void;
    onSubmit: (value: string) => void;
    onStop: () => void;
    showModerationAlert?: boolean;
    moderationAlertText?: string;
    showFeedbackStrip?: boolean;
    feedbackStrip?: React.ReactElement;
    writing?: string;
    stop?: string;
    lang?: string;
    testId?: string;
}
export declare const AIPromptBox: React.ForwardRefExoticComponent<AIPromptBoxProps & React.RefAttributes<HTMLInputElement>>;
