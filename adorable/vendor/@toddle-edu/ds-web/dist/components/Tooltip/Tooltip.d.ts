import React from "react";
import { TooltipProps as RcTooltipProps } from "rc-tooltip/lib/Tooltip";
import "rc-tooltip/assets/bootstrap.css";
import { ThemeType } from "../../Utils/commonTypes";
export interface TooltipProps extends Omit<RcTooltipProps, "overlay"> {
    tooltip?: React.ReactElement | string;
    theme?: ThemeType;
    destroyTooltipOnScroll?: Boolean;
    showArrow?: boolean;
    disabledTooltipStyle?: React.CSSProperties;
    fixArrowPosition?: boolean;
    zIndex?: number;
}
export declare const TooltipV2: (props: TooltipProps) => JSX.Element;
