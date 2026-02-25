import React from "react";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { ButtonPropsV2 } from "./Button";
export interface FilterLabelButtonV2Props extends ButtonPropsV2 {
    label: string;
    labelValue?: string | string[];
    labelStyle?: React.CSSProperties;
}
export declare const FilterLabelButtonV2: React.ForwardRefExoticComponent<FilterLabelButtonV2Props & WithDsVersionProp & React.RefAttributes<HTMLButtonElement>>;
