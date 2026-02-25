import React from "react";
interface ContextProps {
    children?: React.ReactElement;
    areShortcutsEnabled?: boolean;
    areShortcutPromptsEnabled?: boolean;
    setupValidationStateOnMount?: () => any;
    getShortcutValidityStatus?: (state: any) => string;
}
export declare const KeyboardShortcutsContext: React.Context<ContextProps>;
export declare const KeyboardShortcutsProvider: ({ children, ...rest }: ContextProps) => JSX.Element;
export declare const useKeyboardShortcutsContext: () => ContextProps;
export {};
