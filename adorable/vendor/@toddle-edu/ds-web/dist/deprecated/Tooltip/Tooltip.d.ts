/// <reference types="react" />
import "rc-tooltip/assets/bootstrap.css";
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { TooltipProps } from "../../components/Tooltip";
declare const TooltipSelector: (props: TooltipProps & WithDsVersionProp) => JSX.Element;
export { TooltipSelector as Tooltip };
