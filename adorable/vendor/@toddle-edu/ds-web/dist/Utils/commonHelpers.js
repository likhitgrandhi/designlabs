import { htmlToText as _htmlToText } from "html-to-text";
import { useImperativeHandle, useMemo, useRef } from "react";
import _ from "lodash";
export const noop = () => { };
export const EQUAL = "EQUAL";
export const NOT_EQUAL = "NOT_EQUAL";
export const SHORTCUTS_NOT_SUPPORTED = "SHORTCUTS_NOT_SUPPORTED";
export const SHORTCUTS_SUPPORTED = "SHORTCUTS_SUPPORTED";
export const SKIP_DEFAULT_SHORTCUTS = "SKIP_DEFAULT_SHORTCUTS";
export const ADD_DEFAULT_SHORTCUTS = "ADD_DEFAULT_SHORTCUTS";
export const FONT_HEIGHT_PRECISION_VALUE = 1.2;
// for Inputs
export const inputWrapperSizeStyleMap = {
    small: "h-[28px] px-2 py-1.5 rounded-1",
    medium: "h-[36px] px-2.5 py-2 rounded-1.5",
    large: "h-[44px] px-3 py-2.5 rounded-2",
};
export const inputWrapperSpacing = {
    small: "gap-1",
    medium: "gap-1.5",
    large: "gap-2",
};
// for IconButton and IconDisclosure
export const IconButtonIconSizeMap = {
    large: "x-small",
    medium: "xx-small",
    small: "xxx-small",
    "x-small": "xxx-small",
    "xx-small": "xxx-small",
    "xxx-small": "xxxx-small",
};
export const CompactIconButtonIconSizeMap = {
    large: "x-small",
    medium: "xx-small",
    small: "xxx-small",
    "x-small": "xxxx-small",
    "xx-small": "xxxx-small",
    "xxx-small": "xxxx-small",
};
// for Button
export const ButtonIconSizeMapV2 = {
    large: "x-small",
    medium: "xx-small",
    small: "xxx-small",
};
export const ButtonIconSizeMap = {
    large: "xx-small",
    medium: "xx-small",
    small: "xxx-small",
};
const nonIconVariantsMap = {
    link: "",
    "link-progressive": "",
    "link-destructive": "",
    "link-warning": "",
};
export const IconVariantForButtonMap = {
    light: Object.assign({ primary: "on", progressive: "on", "toddle-buddy": "on", destructive: "on", outlined: "default", dismissive: "default", "outlined-subtle": "subtle", plain: "subtle", on: "default", inline: "subtle", "inline-subtle": "", "inline-destructive": "critical", "inline-progressive": "link", "plain-default": "subtle", "plain-subtle": "subtle", dark: "on", neutral: "on" }, nonIconVariantsMap),
    dark: Object.assign({ primary: "on", progressive: "on", "toddle-buddy": "on", destructive: "on", outlined: "dark-default", dismissive: "default", "outlined-subtle": "dark-subtle", plain: "dark-subtle", on: "default", inline: "subtle", "inline-subtle": "", "inline-destructive": "critical", "inline-progressive": "link", "plain-default": "dark-default", "plain-subtle": "dark-subtle", dark: "on", neutral: "default" }, nonIconVariantsMap),
};
export const IconVariantForButtonMapV2 = {
    light: Object.assign(Object.assign({}, IconVariantForButtonMap.light), { inline: "default", "inline-subtle": "subtle" }),
    dark: Object.assign(Object.assign({}, IconVariantForButtonMap.dark), { inline: "dark-default", "inline-subtle": "dark-subtle", "inline-destructive": "on-critical", "inline-progressive": "on-link" }),
};
export const IconVariantActivatedForButtonMap = {
    light: Object.assign({ primary: "on", progressive: "on", "toddle-buddy": "on", destructive: "on", outlined: "default", dismissive: "default", "outlined-subtle": "default", plain: "default", on: "on", dark: "on", inline: "subtle", "inline-subtle": "", "inline-destructive": "on", "inline-progressive": "link", "plain-default": "subtle", "plain-subtle": "subtle", neutral: "on" }, nonIconVariantsMap),
    dark: Object.assign({ primary: "on", progressive: "on", "toddle-buddy": "on", destructive: "on", outlined: "dark-active", dismissive: "default", "outlined-subtle": "dark-active", plain: "dark-text-default", on: "on", dark: "on", inline: "dark-text-default", "inline-subtle": "", "inline-destructive": "dark-critical", "inline-progressive": "dark-link", "plain-default": "dark-active", "plain-subtle": "dark-active", neutral: "default" }, nonIconVariantsMap),
};
export const IconVariantActivatedForButtonMapV2 = {
    light: Object.assign(Object.assign({}, IconVariantActivatedForButtonMap.light), { inline: "default", "inline-subtle": "subtle", "inline-destructive": "dark-critical" }),
    dark: Object.assign(Object.assign({}, IconVariantActivatedForButtonMap.dark), { "inline-subtle": "on", "inline-destructive": "on-critical", "inline-progressive": "on-link" }),
};
export const aspectRatioMap = {
    "1:1": "aspect-ratio-1",
    "16:9": "aspect-ratio-16/9",
    "4:3": "aspect-ratio-4/3",
};
//Get variant for down icon for button
export const getDownIconVariantForButton = (variant) => {
    return ["primary", "destructive", "progressive"].includes(variant)
        ? "on"
        : "default";
};
//Get variant for up icon for button
export const getUpIconVariantForButton = (variant) => {
    return ["primary", "destructive", "progressive"].includes(variant)
        ? "on"
        : "default";
};
export const ConditionalWrapper = ({ condition, wrapper, children, }) => (condition ? wrapper(children) : children);
export const stringToPascalCase = (string) => {
    string = string.replace(/(\w)(\w*)/g, function (g0, g1, g2) {
        return g1.toUpperCase() + g2.toLowerCase();
    });
    return string;
};
export const detectTouchDevice = () => {
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
};
export const getTestId = ({ testId, appendText = "" }) => {
    return testId && appendText ? `${testId}-${appendText}` : testId;
};
export const setEndOfContenteditable = (contentEditableElement) => {
    let range, selection;
    if (document.createRange && contentEditableElement) {
        //Firefox, Chrome, Opera, Safari, IE 9+
        range = document.createRange(); //Create a range (a range is a like the selection but invisible)
        range.selectNodeContents(contentEditableElement); //Select the entire contents of the element with the range
        range.collapse(false); //collapse the range to the end point. false means collapse to end rather than the start
        selection = window.getSelection(); //get the selection object (allows you to change selection)
        selection === null || selection === void 0 ? void 0 : selection.removeAllRanges(); //remove any selections already made
        selection === null || selection === void 0 ? void 0 : selection.addRange(range); //make the range you have just created the visible selection
    }
};
export const getNumberFromString = (input = "") => {
    // returns the number corresponding to the input string
    let num = 0;
    for (let i = 0; i < input.length; i++) {
        let val = input.charCodeAt(i) % 10;
        num += val;
    }
    return num;
};
export const checkStringIsHTMLElement = (str) => /<[a-z][\s\S]*>/i.test(str);
/**
 * @param {String} string
 * @param {Object} options
 * @returns {String}
 *
 * @description see https://github.com/html-to-text/node-html-to-text for more info
 */
export const htmlToText = (string, options) => {
    if (_.isNil(options)) {
        options = {
            wordwrap: 130,
            tags: {
                a: { options: { ignoreHref: true } },
                img: { format: "skip" },
                table: { options: { uppercaseHeaderCells: false } },
                ul: { options: { itemPrefix: " " } },
                h1: { options: { uppercase: false } },
            },
        };
    }
    return _htmlToText(string, options);
};
// function to detect if some markdown exists in a string
// export function detectMarkdown(input: string) {
//   const italicRegex = /(\*|_)([A-Za-z0-9]+.*[A-Za-z0-9]+)\1/g;
//   const boldRegex = /(\*\*|__)([A-Za-z0-9]+.*[A-Za-z0-9]+)\1/g;
//   const unorderedListRegex = /^[-*+] /;
//   const orderedListRegex = /^\d+\. /;
//   const lines = input?.split("\n");
//   if (lines)
//     for (const line of lines) {
//       if (
//         unorderedListRegex.test(line) ||
//         orderedListRegex.test(line) ||
//         boldRegex.test(line) ||
//         italicRegex.test(line)
//       ) {
//         return true;
//       }
//     }
//   return false;
// }
export function detectMarkdown(input) {
    const italicRegex = /(_|\\*)(\S+?)\1/g;
    const boldRegex = /(\*\*|__)(.*?)\1/g;
    const underlineRegex = /<u>(.*?)<\/u>/g;
    const boldItalicRegex = /(\*\*_|__\*)(.*?)\1/g;
    const underlineBoldRegex = /<u>\*\*(.*?)\*\*<\/u>/g;
    const underlineItalicRegex = /<u>(_|\\*)(.*?)\1<\/u>/g;
    const underlineBoldItalicRegex = /<u>\*\*(_|\\*)(.*?)\1\*\*<\/u>/g;
    const unorderedListRegex = /^\s*[-*+]\s/;
    const orderedListRegex = /^\s*\d+\.\s/;
    const headingRegex = /^(#{1,6})\s+(.+)/;
    const lines = input === null || input === void 0 ? void 0 : input.split("\n");
    if (lines) {
        for (const line of lines) {
            if (unorderedListRegex.test(line) ||
                orderedListRegex.test(line) ||
                boldRegex.test(line) ||
                italicRegex.test(line) ||
                underlineRegex.test(line) ||
                boldItalicRegex.test(line) ||
                underlineBoldRegex.test(line) ||
                underlineItalicRegex.test(line) ||
                underlineBoldItalicRegex.test(line) ||
                headingRegex.test(line)) {
                return true;
            }
        }
    }
    return false;
}
export function convertStringToKebabCase(label) {
    return label.split(" ").join("-").toLowerCase();
}
export const fallbackPressedKey = {
    code: "",
    altKey: false,
    shiftKey: false,
    ctrlKey: false,
    metaKey: false,
};
export const fallbackShortcutObject = {
    code: "",
    label: "",
    altKey: false,
    shiftKey: false,
    ctrlKey: false,
    metaKey: false,
};
export const getShortcutEqualityStatus = (sourceShortcut, targetShortcut) => {
    const { code: sourceShortcutCode, altKey: sourceShortcutAltKey = false, shiftKey: sourceShortcutShiftKey = false, ctrlKey: sourceShortcutCtrlKey = false, metaKey: sourceShortcutMetaKey = false, } = sourceShortcut;
    const { code: targetShortcutCode, altKey: targetShortcutAltKey = false, shiftKey: targetShortcutShiftKey = false, ctrlKey: targetShortcutCtrlKey = false, metaKey: targetShortcutMetaKey = false, } = targetShortcut;
    return sourceShortcutCode === targetShortcutCode &&
        sourceShortcutAltKey === targetShortcutAltKey &&
        sourceShortcutShiftKey === targetShortcutShiftKey &&
        sourceShortcutCtrlKey === targetShortcutCtrlKey &&
        sourceShortcutMetaKey === targetShortcutMetaKey
        ? EQUAL
        : NOT_EQUAL;
};
export function splitLegacyProps(props) {
    return Object.keys(props).reduce((acc, key) => {
        if (key.startsWith("_legacy_")) {
            acc.legacyProps[key.replace("_legacy_", "")] = props[key];
        }
        else {
            acc.propsWithoutLegacy[key] = props[key];
        }
        return acc;
    }, {
        legacyProps: {},
        propsWithoutLegacy: {},
    });
}
export const getBrowserInfo = () => {
    const browserInfo = {
        isChrome: false,
        isFirefox: false,
        isSafari: false,
    };
    const userAgent = navigator.userAgent;
    if (userAgent) {
        if (userAgent.includes("Firefox")) {
            browserInfo.isFirefox = true;
        }
        else if (userAgent.includes("Chrome") &&
            !userAgent.includes("Chromium")) {
            browserInfo.isChrome = true;
        }
        else if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) {
            browserInfo.isSafari = true;
        }
    }
    return browserInfo;
};
/**
 * Maps to the global color tokens
 */
const globalColors = [
    "--blue",
    "--green",
    "--neutral",
    "--orange",
    "--pink",
    "--purple",
    "--red",
    "--teal",
    "--violet",
    "--yellow",
];
const globalColorsRegex = new RegExp(`^(${globalColors.join("|")})`);
/**
 * This function is used to get the hex color value of a global token
 * @param color global css variable name
 * @returns hex color value of the css variable
 */
export const getGlobalColorTokenHexCode = (color) => {
    const isGlobalColor = globalColorsRegex.test(color);
    if (!isGlobalColor) {
        return;
    }
    const bodyElement = document.body;
    const style = getComputedStyle(bodyElement);
    const colorValue = style.getPropertyValue(color);
    return colorValue.length === 0 ? undefined : colorValue;
};
export function createDOMRef(ref) {
    return {
        UNSAFE_getDOMNode() {
            return ref.current;
        },
    };
}
export function createFocusableRef(domRef, focusableRef = domRef) {
    return Object.assign(Object.assign({}, createDOMRef(domRef)), { focus() {
            if (focusableRef.current) {
                focusableRef.current.focus();
            }
        } });
}
export function useDOMRef(ref) {
    const domRef = useRef(null);
    useImperativeHandle(ref, () => createDOMRef(domRef));
    return domRef;
}
export function useFocusableRef(ref, focusableRef) {
    const domRef = useRef(null);
    useImperativeHandle(ref, () => createFocusableRef(domRef, focusableRef));
    return domRef;
}
export function unwrapDOMRef(ref) {
    return {
        get current() {
            return ref.current && ref.current.UNSAFE_getDOMNode();
        },
    };
}
export function useUnwrapDOMRef(ref) {
    return useMemo(() => unwrapDOMRef(ref), [ref]);
}
/**
 * Escapes special regex characters in a string to make it safe for use in RegExp constructor
 * @param string - The string to escape
 * @returns The escaped string safe for use in regex patterns
 * @example
 * escapeRegExp("hello[world]") // returns "hello\\[world\\]"
 */
export function escapeRegExp(string) {
    return string.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw `\$&`);
}
//# sourceMappingURL=commonHelpers.js.map