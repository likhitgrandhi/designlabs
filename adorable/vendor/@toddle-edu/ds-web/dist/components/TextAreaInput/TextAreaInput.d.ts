import React from "react";
import { TextareaAutosizeProps } from "react-textarea-autosize";
export interface TextAreaInputV2Props extends TextareaAutosizeProps {
    error?: string;
    label?: string;
    testId?: string;
    subText?: string;
    labelSuffix?: React.ReactElement;
}
export declare const TextAreaInputV2: React.ForwardRefExoticComponent<TextAreaInputV2Props & React.RefAttributes<HTMLTextAreaElement>>;
