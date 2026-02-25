var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import React, { createContext, useContext, useMemo } from "react";
const contextValues = {
    areShortcutsEnabled: false,
    areShortcutPromptsEnabled: false,
};
export const KeyboardShortcutsContext = createContext(contextValues);
// Setting up provider
export const KeyboardShortcutsProvider = (_a) => {
    var { children } = _a, rest = __rest(_a, ["children"]);
    const { Provider } = KeyboardShortcutsContext;
    const contextValue = useMemo(() => ({
        areShortcutsEnabled: rest.areShortcutsEnabled,
        areShortcutPromptsEnabled: rest.areShortcutPromptsEnabled,
        setupValidationStateOnMount: rest.setupValidationStateOnMount,
        getShortcutValidityStatus: rest.getShortcutValidityStatus,
    }), [
        rest.areShortcutsEnabled,
        rest.areShortcutPromptsEnabled,
        rest.setupValidationStateOnMount,
        rest.getShortcutValidityStatus,
    ]);
    return React.createElement(Provider, { value: contextValue }, children);
};
// Hook to consume the context
export const useKeyboardShortcutsContext = () => {
    return useContext(KeyboardShortcutsContext);
};
//# sourceMappingURL=KeyboardShortcutsContext.js.map