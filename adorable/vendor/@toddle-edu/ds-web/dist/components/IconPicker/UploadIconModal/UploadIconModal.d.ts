import React from "react";
import { IconProp } from "../utils";
export interface UploadIconModalProps {
    icons?: IconProp[];
    onClose: () => void;
    onSave?: (data: {
        iconName: string;
        processedSvg: string;
    }) => void;
    testId?: string;
}
export declare const UploadIconModal: React.FC<UploadIconModalProps>;
