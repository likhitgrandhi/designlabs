import { RefObject } from "react";
interface TooltipVisibilityObserverParams {
    elementRef: RefObject<HTMLElement>;
    dependencies?: any[];
}
declare const useTooltipVisibilityObserver: ({ elementRef, dependencies, }: TooltipVisibilityObserverParams) => boolean;
export default useTooltipVisibilityObserver;
