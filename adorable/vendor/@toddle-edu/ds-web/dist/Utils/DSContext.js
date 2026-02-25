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
import locales from "../locales";
const DEFAULT_CONTEXT_VALUES = {
    language: "en",
    isChina: false,
};
export const DSContext = createContext(DEFAULT_CONTEXT_VALUES);
/**
 * DSProvider - Provides design system context to child components
 * Supports nesting: child providers inherit values from parent providers
 */
export const DSProvider = (_a) => {
    var { children, language } = _a, rest = __rest(_a, ["children", "language"]);
    const parentContext = useContext(DSContext);
    const { Provider } = DSContext;
    const { dsVersion, isChina: propsIsChina, useNewV2ColorPicker, useNewV2ChecklistDropdown, } = rest;
    const { language: parentLanguage, isChina: parentIsChina, dsVersion: parentDSVersion, useNewV2ColorPicker: parentUseNewV2ColorPicker, useNewV2ChecklistDropdown: parentUseNewV2ChecklistDropdown, } = parentContext;
    // Special handling for isChina: once true in any parent, remains true for all children
    const isChina = parentIsChina || propsIsChina || false;
    // Resolve context values: props override parent, fallback to parent
    const resolvedLanguage = language !== null && language !== void 0 ? language : parentLanguage;
    const resolvedDsVersion = dsVersion !== null && dsVersion !== void 0 ? dsVersion : parentDSVersion;
    const resolvedUseNewV2ColorPicker = useNewV2ColorPicker !== null && useNewV2ColorPicker !== void 0 ? useNewV2ColorPicker : parentUseNewV2ColorPicker;
    const resolvedUseNewV2ChecklistDropdown = useNewV2ChecklistDropdown !== null && useNewV2ChecklistDropdown !== void 0 ? useNewV2ChecklistDropdown : parentUseNewV2ChecklistDropdown;
    const contextValue = useMemo(() => ({
        language: resolvedLanguage,
        dsVersion: resolvedDsVersion,
        isChina,
        useNewV2ColorPicker: resolvedUseNewV2ColorPicker,
        useNewV2ChecklistDropdown: resolvedUseNewV2ChecklistDropdown,
    }), [
        resolvedLanguage,
        resolvedDsVersion,
        isChina,
        resolvedUseNewV2ColorPicker,
        resolvedUseNewV2ChecklistDropdown,
    ]);
    return React.createElement(Provider, { value: contextValue }, children);
};
// Hook to use DSContext
export const useDSContext = () => {
    return useContext(DSContext);
};
// Function to get translation t function based upon lang
export const useTranslation = (lang) => {
    const { language } = useDSContext();
    const currentLang = lang || language || "en";
    return (key) => { var _a; return ((_a = locales[currentLang]) === null || _a === void 0 ? void 0 : _a[key]) || locales["en"][key] || `# ${key}`; };
};
//# sourceMappingURL=DSContext.js.map