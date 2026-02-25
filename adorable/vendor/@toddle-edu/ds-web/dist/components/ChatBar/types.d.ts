import React, { ReactElement } from "react";
import { MediaCardPropsV2 } from "../MediaCard/MediaCard";
import type { ModeType } from "../../Utils/commonTypes";
export interface ChatBarPropsV2 {
    id?: string;
    mode?: ModeType;
    attachments?: AttachmentPropsV2[];
    onDeleteClick?: (id: string) => void;
    initialValue?: string;
    isUploading?: boolean;
    isVisible?: boolean;
    actionItems?: React.ReactElement;
    options?: OptionDataTypeV2[];
    placeholder?: string;
    focus?: boolean;
    onSend?: (value: string, mentions: OptionDataTypeV2[]) => void;
    onMentionActive?: (active: boolean) => void;
    onCancelClick?: React.MouseEventHandler;
    onChange?: (value: any) => void;
    enableChatPanel?: boolean;
    onClickMediaCard?: (attachment: AttachmentPropsV2) => void;
    replyContainer?: React.ReactElement;
    scrollTarget?: HTMLElement | null;
    suggestionsPortalHost?: HTMLElement | null;
    lang?: string;
    sendOnEnter?: boolean;
    containerStyle?: React.CSSProperties;
    metaData?: any;
    chatPanelRef?: any;
    plugins?: any;
    testId?: string;
    customChatContainer?: any;
    onDrop?: (event: React.DragEvent) => void;
}
export interface MentionSuggestionProps {
    highlightedDisplay?: boolean | React.ReactChild | React.ReactFragment | React.ReactPortal | null;
    suggestion: {
        display: string | undefined;
        id: {
            toString: () => string | undefined;
        };
        profile: string | undefined;
        labelSuffix: ReactElement;
        role: boolean | React.ReactChild | React.ReactFragment | React.ReactPortal | null | undefined;
    };
}
export interface OptionDataTypeV2 {
    id: string;
    display: string;
    profile?: string;
    role?: string[];
}
export interface AttachmentPropsV2 extends MediaCardPropsV2 {
    id: string;
}
