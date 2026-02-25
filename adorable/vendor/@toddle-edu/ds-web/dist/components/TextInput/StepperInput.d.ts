/// <reference types="react" />
import { TextInputPropsV2 } from "../../deprecated/TextInput";
export interface StepperInputProps extends Omit<TextInputPropsV2, "onChange"> {
    value: number | undefined;
    onChange?: (value: number | undefined) => void;
    min?: number;
    max?: number;
    step?: number;
    placeholder?: string;
    disabled?: boolean;
    error?: string;
    [`aria-labelledby`]?: string;
    [`aria-describedby`]?: string;
}
export declare const StepperInput: {
    ({ onChange, value, min, max, step, placeholder, disabled, error, testId, [`aria-labelledby`]: ariaLabelledBy, [`aria-describedby`]: ariaDescribedBy, ...rest }: StepperInputProps): JSX.Element;
    displayName: string;
};
