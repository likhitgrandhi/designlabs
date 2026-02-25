import React from "react";
import { TextInputProps } from "./TextInput";
import { TextInputPropsV2 } from "../../../components/TextInput";
import { WithDsVersionProp } from "../../../Utils/commonTypes";
declare const PasswordTextInputSelector: React.ForwardRefExoticComponent<((TextInputPropsV2 | TextInputProps) & WithDsVersionProp) & React.RefAttributes<HTMLInputElement>>;
export { PasswordTextInputSelector as PasswordTextInput };
