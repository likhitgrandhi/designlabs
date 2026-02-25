import { useState, useEffect } from "react";
/**
 * A hook that tracks whether the user's focus originated from mouse or keyboard.
 *
 * @returns {boolean} - True if the last interaction was with a mouse, false if it was with keyboard
 */
const useMouseFocusDetection = () => {
    const [isMouseFocus, setIsMouseFocus] = useState(false);
    useEffect(() => {
        const handleMouseDown = () => {
            setIsMouseFocus(true);
        };
        const handleKeyDown = () => {
            setIsMouseFocus(false);
        };
        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);
    return isMouseFocus;
};
export default useMouseFocusDetection;
//# sourceMappingURL=useMouseFocusDetection.js.map