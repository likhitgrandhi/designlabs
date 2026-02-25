import { useCallback, useState } from "react";
const useDimensions = () => {
    const [rect, setRect] = useState();
    const ref = useCallback((node) => {
        if (node !== null) {
            setRect(node.getBoundingClientRect());
        }
    }, []);
    return [rect, ref];
};
export default useDimensions;
//# sourceMappingURL=useDimensions.js.map