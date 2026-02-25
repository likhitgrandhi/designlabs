import React from "react";
import { MediaCardProps } from "../MediaCard";
import { ModeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { ChatBarPropsV2 } from "../../components/ChatBar";
export interface OptionDataType {
    id: string;
    display: string;
    profile?: string;
    role?: string[];
}
export interface AttachmentProps extends MediaCardProps {
    id: string;
}
export interface ChatBarProps {
    id?: string;
    mode?: ModeType;
    attachments?: AttachmentProps[];
    onDeleteClick?: (id: string) => void;
    initialValue?: string;
    isUploading?: boolean;
    isVisible?: boolean;
    actionItems?: React.ReactElement;
    options?: OptionDataType[];
    placeholder?: string;
    focus?: boolean;
    onSend?: (value: string, mentions: OptionDataType[]) => void;
    onMentionActive?: (active: boolean) => void;
    onCancelClick?: React.MouseEventHandler;
    onChange?: (value: any) => void;
    enableChatPanel?: boolean;
    onClickMediaCard?: (attachment: AttachmentProps) => void;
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
}
declare const ChatBarSelector: React.ForwardRefExoticComponent<((ChatBarPropsV2 | ChatBarProps) & WithDsVersionProp) & React.RefAttributes<any>>;
export { ChatBarSelector as ChatBar };
