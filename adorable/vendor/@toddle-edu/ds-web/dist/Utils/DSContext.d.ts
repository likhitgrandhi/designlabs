import React from "react";
/**
 * Context properties for the Design System
 */
interface ContextProps {
    children?: React.ReactElement;
    language?: string;
    dsVersion?: "1.0" | "2.0";
    isChina?: boolean;
    useNewV2ColorPicker?: boolean;
    useNewV2ChecklistDropdown?: boolean;
}
export declare const DSContext: React.Context<ContextProps>;
/**
 * DSProvider - Provides design system context to child components
 * Supports nesting: child providers inherit values from parent providers
 */
export declare const DSProvider: ({ children, language, ...rest }: ContextProps) => JSX.Element;
export declare const useDSContext: () => ContextProps;
export declare const useTranslation: (lang?: string | undefined) => (key: string) => string;
export {};
