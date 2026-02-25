import React from "react";
import { AlertPropsV2 } from "../../components/Alert";
import { WithDsVersionProp } from "../../Utils/commonTypes";
export interface AlertProps {
    type?: "info" | "error" | "warning" | "success";
    title?: string;
    message: string;
    showIcon?: boolean;
    isClosable?: boolean;
    onClose?: React.MouseEventHandler;
    disabled?: boolean;
    isChecked?: boolean;
    onChange?: React.ChangeEventHandler;
    actionElement?: React.ReactElement;
    actionElementPosition?: "right" | "bottom";
    testId?: string;
    style?: React.CSSProperties;
}
export interface LegacyAlertProps extends AlertProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the AlertV2 component instead.
     */
    _legacy_actionElementPosition?: "right" | "bottom";
}
declare const AlertSelector: (props: (AlertProps | LegacyAlertProps | AlertPropsV2) & WithDsVersionProp) => JSX.Element;
export { AlertSelector as Alert };
