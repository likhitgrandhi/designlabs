/// <reference types="react" />
import { DOMRef, DOMRefValue, FocusableElement, FocusableRef, FocusableRefValue, PressedKeyType, RefObject, ShortcutPropType } from "./commonTypes";
export declare const noop: () => void;
export declare const EQUAL = "EQUAL";
export declare const NOT_EQUAL = "NOT_EQUAL";
export declare const SHORTCUTS_NOT_SUPPORTED = "SHORTCUTS_NOT_SUPPORTED";
export declare const SHORTCUTS_SUPPORTED = "SHORTCUTS_SUPPORTED";
export declare const SKIP_DEFAULT_SHORTCUTS = "SKIP_DEFAULT_SHORTCUTS";
export declare const ADD_DEFAULT_SHORTCUTS = "ADD_DEFAULT_SHORTCUTS";
export declare const FONT_HEIGHT_PRECISION_VALUE = 1.2;
export declare const inputWrapperSizeStyleMap: {
    small: string;
    medium: string;
    large: string;
};
export declare const inputWrapperSpacing: {
    small: string;
    medium: string;
    large: string;
};
export declare const IconButtonIconSizeMap: {
    large: string;
    medium: string;
    small: string;
    "x-small": string;
    "xx-small": string;
    "xxx-small": string;
};
export declare const CompactIconButtonIconSizeMap: {
    large: string;
    medium: string;
    small: string;
    "x-small": string;
    "xx-small": string;
    "xxx-small": string;
};
export declare const ButtonIconSizeMapV2: {
    large: string;
    medium: string;
    small: string;
};
export declare const ButtonIconSizeMap: {
    large: string;
    medium: string;
    small: string;
};
export declare const IconVariantForButtonMap: {
    light: {
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        inline: string;
        "inline-subtle": string;
        "inline-destructive": string;
        "inline-progressive": string;
        "plain-default": string;
        "plain-subtle": string;
        dark: string;
        neutral: string;
    };
    dark: {
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        inline: string;
        "inline-subtle": string;
        "inline-destructive": string;
        "inline-progressive": string;
        "plain-default": string;
        "plain-subtle": string;
        dark: string;
        neutral: string;
    };
};
export declare const IconVariantForButtonMapV2: {
    light: {
        inline: string;
        "inline-subtle": string;
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        "inline-destructive": string;
        "inline-progressive": string;
        "plain-default": string;
        "plain-subtle": string;
        dark: string;
        neutral: string;
    };
    dark: {
        inline: string;
        "inline-subtle": string;
        "inline-destructive": string;
        "inline-progressive": string;
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        "plain-default": string;
        "plain-subtle": string;
        dark: string;
        neutral: string;
    };
};
export declare const IconVariantActivatedForButtonMap: {
    light: {
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        dark: string;
        inline: string;
        "inline-subtle": string;
        "inline-destructive": string;
        "inline-progressive": string;
        "plain-default": string;
        "plain-subtle": string;
        neutral: string;
    };
    dark: {
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        dark: string;
        inline: string;
        "inline-subtle": string;
        "inline-destructive": string;
        "inline-progressive": string;
        "plain-default": string;
        "plain-subtle": string;
        neutral: string;
    };
};
export declare const IconVariantActivatedForButtonMapV2: {
    light: {
        inline: string;
        "inline-subtle": string;
        "inline-destructive": string;
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        dark: string;
        "inline-progressive": string;
        "plain-default": string;
        "plain-subtle": string;
        neutral: string;
    };
    dark: {
        "inline-subtle": string;
        "inline-destructive": string;
        "inline-progressive": string;
        link: string;
        "link-progressive": string;
        "link-destructive": string;
        "link-warning": string;
        primary: string;
        progressive: string;
        "toddle-buddy": string;
        destructive: string;
        outlined: string;
        dismissive: string;
        "outlined-subtle": string;
        plain: string;
        on: string;
        dark: string;
        inline: string;
        "plain-default": string;
        "plain-subtle": string;
        neutral: string;
    };
};
export declare const aspectRatioMap: {
    "1:1": string;
    "16:9": string;
    "4:3": string;
};
export declare const getDownIconVariantForButton: (variant: string) => "on" | "default";
export declare const getUpIconVariantForButton: (variant: string) => "on" | "default";
export declare const ConditionalWrapper: ({ condition, wrapper, children, }: {
    condition: boolean;
    wrapper: (child: React.ReactNode) => React.ReactElement;
    children: React.ReactNode;
}) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
export declare const stringToPascalCase: (string: string) => string;
export declare const detectTouchDevice: () => boolean;
declare type TestIdParams = {
    appendText?: string;
    testId: string | undefined;
};
export declare const getTestId: ({ testId, appendText }: TestIdParams) => string | undefined;
export declare const setEndOfContenteditable: (contentEditableElement?: HTMLElement | null | undefined) => void;
export declare const getNumberFromString: (input?: string) => number;
export declare const checkStringIsHTMLElement: (str: string) => boolean;
/**
 * @param {String} string
 * @param {Object} options
 * @returns {String}
 *
 * @description see https://github.com/html-to-text/node-html-to-text for more info
 */
export declare const htmlToText: (string: string, options?: object | undefined) => string;
export declare function detectMarkdown(input: string): boolean;
export declare function convertStringToKebabCase(label: string): string;
export declare const fallbackPressedKey: PressedKeyType;
export declare const fallbackShortcutObject: ShortcutPropType;
export declare const getShortcutEqualityStatus: (sourceShortcut: PressedKeyType, targetShortcut: PressedKeyType) => "EQUAL" | "NOT_EQUAL";
export declare function splitLegacyProps<T extends Record<string, any>>(props: T): {
    legacyProps: Record<string, any>;
    propsWithoutLegacy: Record<string, any>;
};
export declare const getBrowserInfo: () => {
    isChrome: boolean;
    isFirefox: boolean;
    isSafari: boolean;
};
/**
 * This function is used to get the hex color value of a global token
 * @param color global css variable name
 * @returns hex color value of the css variable
 */
export declare const getGlobalColorTokenHexCode: (color: string) => string | undefined;
export declare function createDOMRef<T extends HTMLElement = HTMLElement>(ref: RefObject<T | null>): DOMRefValue<T>;
export declare function createFocusableRef<T extends HTMLElement = HTMLElement>(domRef: RefObject<T | null>, focusableRef?: RefObject<FocusableElement | null>): FocusableRefValue<T>;
export declare function useDOMRef<T extends HTMLElement = HTMLElement>(ref: DOMRef<T>): RefObject<T | null>;
export declare function useFocusableRef<T extends HTMLElement = HTMLElement>(ref: FocusableRef<T>, focusableRef?: RefObject<FocusableElement | null>): RefObject<T | null>;
export declare function unwrapDOMRef<T extends HTMLElement>(ref: RefObject<DOMRefValue<T> | null>): RefObject<T | null>;
export declare function useUnwrapDOMRef<T extends HTMLElement>(ref: RefObject<DOMRefValue<T> | null>): RefObject<T | null>;
/**
 * Escapes special regex characters in a string to make it safe for use in RegExp constructor
 * @param string - The string to escape
 * @returns The escaped string safe for use in regex patterns
 * @example
 * escapeRegExp("hello[world]") // returns "hello\\[world\\]"
 */
export declare function escapeRegExp(string: string): string;
export {};
