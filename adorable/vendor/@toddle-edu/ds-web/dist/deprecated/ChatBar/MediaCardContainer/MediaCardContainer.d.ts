/// <reference types="react" />
import { AttachmentProps } from "../ChatBar";
interface MediaCardContainerProps {
    id: string;
    attachments: AttachmentProps[];
    onDeleteClick: (name: string) => void;
    onClickMediaCard: (card: AttachmentProps) => void;
    testId?: string;
}
export declare const MediaCardContainer: ({ id, attachments, onDeleteClick, onClickMediaCard, testId, }: MediaCardContainerProps) => JSX.Element;
export {};
