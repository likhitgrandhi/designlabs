import _includes from "lodash/includes";
import { useRef, useEffect, useCallback } from "react";
import useLatestValue from "./useLatestValue";
import { useKeyboardShortcutsContext } from "../Utils/KeyboardShortcutsContext";
const useKeyboardShortcuts = ({ handleShortcuts, maxShortcutLength = 1, areGlobalShortcuts = false, areShortcutsEnabled, shouldExecuteInCapturePhase = false, }) => {
    /**
     * Here, we are storing callback function handleShortcuts as a ref, so that
     * we don't face problem of stale closure inside that function.
     * Since, all other memoized functions are closing over this ref, they
     * will always get the latest function of handleShortcuts.
     */
    const handleShortcutsLatest = useLatestValue(handleShortcuts);
    const { getShortcutValidityStatus, setupValidationStateOnMount } = useKeyboardShortcutsContext();
    const getShortcutValidityStatusLatest = useLatestValue(getShortcutValidityStatus ? getShortcutValidityStatus : () => "VALID");
    const validationStateRef = useRef(null);
    const debounceTimeoutRef = useRef(null);
    const pressedKeysRef = useRef([]);
    const clearPressedKeys = useCallback(() => {
        pressedKeysRef.current = [];
    }, []);
    const onKeyDown = useCallback((event) => {
        var _a;
        if (!areGlobalShortcuts &&
            getShortcutValidityStatusLatest.current(validationStateRef.current) ===
                "INVALID")
            return;
        const { key, code, shiftKey, altKey, ctrlKey, metaKey } = event;
        const specialKeys = ["Shift", "Meta", "Alt", "Control", "Tab"];
        if (_includes(specialKeys, key)) {
            return;
        }
        if (maxShortcutLength !== 1) {
            if (debounceTimeoutRef.current) {
                clearTimeout(debounceTimeoutRef.current);
            }
            debounceTimeoutRef.current = window.setTimeout(clearPressedKeys, 1000);
        }
        pressedKeysRef.current.push({ code, shiftKey, altKey, ctrlKey, metaKey });
        const didFindMatchingShortcut = (_a = handleShortcutsLatest.current) === null || _a === void 0 ? void 0 : _a.call(handleShortcutsLatest, pressedKeysRef.current, event);
        if (didFindMatchingShortcut) {
            /**
             * This is required, because particularly in search bar,
             * when we use a keyboard character to focus it, it is also typed
             * in the search bar at the same time. So, to handle that case, we are
             * calling preventDefault.
             *
             * Note: This is done conditionally to avoid breaking the shortcuts behaviour provided by the browser.
             * Like: Cmd + 1 to switch to first tab in browser.
             */
            event.preventDefault();
            clearPressedKeys();
        }
        if (maxShortcutLength === 1) {
            clearPressedKeys();
        }
    }, []);
    useEffect(() => {
        var _a;
        if (areShortcutsEnabled) {
            (_a = document === null || document === void 0 ? void 0 : document.addEventListener) === null || _a === void 0 ? void 0 : _a.call(document, "keydown", onKeyDown, shouldExecuteInCapturePhase);
        }
        return () => {
            var _a;
            if (areShortcutsEnabled) {
                (_a = document === null || document === void 0 ? void 0 : document.removeEventListener) === null || _a === void 0 ? void 0 : _a.call(document, "keydown", onKeyDown, shouldExecuteInCapturePhase);
            }
        };
    }, [areShortcutsEnabled]);
    useEffect(() => {
        validationStateRef.current = setupValidationStateOnMount === null || setupValidationStateOnMount === void 0 ? void 0 : setupValidationStateOnMount();
    }, []);
};
export default useKeyboardShortcuts;
//# sourceMappingURL=useKeyboardShortcuts.js.map