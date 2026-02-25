"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fontStyles = void 0;
var fontFamily = "AvenirNext, Avenir Next, Arial, serif, sans-serif, system-ui";
var fontStyles = {
    regular: {
        fontFamily: fontFamily,
        fontWeight: 400,
    },
    // italic: {
    //   fontFamily: "AvenirNextLTW01-Italic",
    // },
    medium: {
        fontFamily: fontFamily,
        fontWeight: 500,
    },
    mediumItalic: {
        fontFamily: fontFamily,
        fontWeight: 500,
        fontStyle: "italic",
    },
    demiBold: {
        fontFamily: fontFamily,
        fontWeight: 600,
    },
    bold: {
        fontFamily: fontFamily,
        fontWeight: 700,
    },
    extraBold: {
        fontFamily: fontFamily,
        fontWeight: 800,
    },
    black: {
        fontFamily: fontFamily,
        fontWeight: 900,
    },
    demiBoldItalic: {
        fontFamily: fontFamily,
        fontWeight: 600,
        fontStyle: "italic",
    },
};
exports.fontStyles = fontStyles;
