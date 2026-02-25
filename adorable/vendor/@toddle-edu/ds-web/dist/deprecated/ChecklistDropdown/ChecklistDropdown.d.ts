import React from "react";
import { DropDownProps } from "antd";
import { ChecklistOverlayProps } from "./ChecklistOverlay/ChecklistOverlay";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { ChecklistDropdownPropsV2 } from "../ChecklistDropdownV2";
import { ChecklistDropdownProps as ARIAChecklistDropdownProps } from "../../components/ChecklistDropdown";
export interface ChecklistDropdownProps extends Omit<DropDownProps, "overlay">, ChecklistOverlayProps {
    children: React.ReactElement;
    scrollContainerRef?: any;
    testId?: string;
    lang?: string;
}
declare const ChecklistDropdownSelector: {
    (props: (ChecklistDropdownProps | ChecklistDropdownPropsV2 | ARIAChecklistDropdownProps) & WithDsVersionProp & {
        useNewV2?: boolean;
    }): JSX.Element;
    displayName: string;
};
export { ChecklistDropdownSelector as ChecklistDropdown };
