import React from "react";
import { WithDsVersionProp } from "../../Utils/commonTypes";
export interface FormInputErrorProps {
    error?: string;
    className?: string;
}
declare const FormInputErrorSelector: React.ForwardRefExoticComponent<FormInputErrorProps & WithDsVersionProp & React.RefAttributes<HTMLSpanElement>>;
export { FormInputErrorSelector as FormInputError };
