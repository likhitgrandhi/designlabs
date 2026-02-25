import { useEffect, useState, useCallback } from "react";
const useTooltipVisibilityObserver = ({ elementRef, dependencies = [], }) => {
    const [showTooltip, setShowTooltip] = useState(false);
    const checkOverflow = useCallback((element) => {
        setShowTooltip(() => {
            const doesElementOverflow = element.scrollWidth > element.offsetWidth;
            return doesElementOverflow;
        });
    }, []);
    useEffect(() => {
        if (!elementRef || !elementRef.current)
            return;
        const element = elementRef.current;
        checkOverflow(element);
        if (!window.ResizeObserver)
            return;
        const elementResizeObserver = new ResizeObserver(() => {
            /**
             * Do not use the above element variable here,
             * as it may not be the same element if the component has re-rendered.
             *
             * Instead, use the current ref which is always up-to-date.
             */
            if (elementRef.current) {
                checkOverflow(elementRef.current);
            }
        });
        elementResizeObserver.observe(element);
        return () => {
            elementResizeObserver.disconnect();
        };
    }, [elementRef, checkOverflow, ...dependencies]);
    return showTooltip;
};
export default useTooltipVisibilityObserver;
//# sourceMappingURL=useTooltipVisibilityObserver.js.map