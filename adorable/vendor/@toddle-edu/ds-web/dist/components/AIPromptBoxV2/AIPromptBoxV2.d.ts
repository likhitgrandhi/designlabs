import React from "react";
import { OptionInterface } from "../../deprecated/Dropdown";
export interface AIPromptBoxV2Props {
    isStreaming?: boolean;
    response?: React.ReactElement | string;
    placeholder?: string;
    preText?: string;
    menuOptions: Array<ExtendedOptionInterface>;
    aiVoiceComponent?: React.ReactElement;
    responseStyle?: React.CSSProperties;
    onOptionClick: (value: ExtendedOptionInterface) => void;
    onClickOutside?: (value: boolean) => void;
    onChange?: (value: string) => void;
    onSubmit: (value: string) => void;
    onStop: () => void;
    showModerationAlert?: boolean;
    moderationAlertText?: string;
    showFeedbackStrip?: boolean;
    feedbackStrip?: React.ReactElement;
    streamingActionText?: string;
    stopStreamingButtonText?: string;
    lang?: string;
    menuPlacement?: "top" | "bottom";
    onSuffixClick?: (value: optionActionInterface) => void;
    menuStyle?: React.CSSProperties;
    onDiscard?: () => void;
    isEditorEmpty?: boolean;
    testId?: string;
    hasOverlayForDiscard?: boolean;
    anchorElem: any;
    setAIInputValue?: (value: string) => void;
    OverrideIconComponent?: React.ReactElement;
}
declare type optionType = "recent" | "draft" | "external";
interface optionActionInterface {
    key: string;
    label?: string;
    parentKey?: string | null;
    type?: optionType;
}
export interface ExtendedOptionInterface extends OptionInterface {
    type?: optionType;
    parentKey?: string | null;
    default?: string;
    isSticky?: boolean;
}
export declare const AIPromptBoxV2: React.ForwardRefExoticComponent<AIPromptBoxV2Props & React.RefAttributes<HTMLInputElement>>;
export {};
