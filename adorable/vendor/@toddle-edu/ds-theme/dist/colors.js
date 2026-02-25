"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.colors = exports.global_colors = exports.decorativeSurfaceColors = exports.borderColors = exports.iconStateColors = exports.iconColors = exports.textColors = exports.interactionColors = exports.surfaceColors = exports.BASE_COLORS = void 0;
exports.BASE_COLORS = {
    transparent: "transparent",
    current: "currentColor",
    // Neutral colors
    black: "#000000",
    neutral200: "#222222",
    neutral300: "#484848",
    neutral400: "#717171",
    neutral500: "#b0b0b0",
    neutral600: "#dbdbdb",
    neutral700: "#ebebeb",
    neutral800: "#f2f2f2",
    neutral900: "#f9f9f9",
    white: "#ffffff",
    //Primary Colors
    red42: "#af273e",
    red52: "#d33852",
    red66: "#f75961",
    //Blue Colors
    blue100: "#002e39",
    blue200: "#013e4e",
    blue300: "#016273",
    blue400: "#008392",
    blue500: "#05b2c7",
    blue600: "#1ad1e5",
    blue700: "#6bdeef",
    blue800: "#92f2ff",
    blue900: "#caf8ff",
    blue950: "#ebfcff",
    //Yellow Colors
    yellow100: "#523800",
    yellow200: "#704D00",
    yellow300: "#9F6D00",
    yellow400: "#BF8000",
    yellow500: "#ffab00",
    yellow600: "#ffbd33",
    yellow700: "#ffce66",
    yellow800: "#ffdf99",
    yellow900: "#ffedc1",
    yellow950: "#fff9eb",
    //Violet Colors
    violet100: "#14137e",
    violet200: "#282796",
    violet300: "#3c3cad",
    violet400: "#5050c5",
    violet500: "#6464dc",
    violet600: "#8888f2",
    violet700: "#a3a3f5",
    violet800: "#c5c5fc",
    violet900: "#e3e3fc",
    violet950: "#f5f5ff",
    //Teal Colors
    teal100: "#0b4341",
    teal200: "#165b50",
    teal300: "#1c725d",
    teal400: "#23856d",
    teal500: "#2eaa8b",
    teal600: "#47ceac",
    teal700: "#75ddc3",
    teal800: "#a2ecd8",
    teal900: "#d0fbef",
    teal950: "#ebfffa",
    //Pink Colors
    pink100: "#76254f",
    pink200: "#93355a",
    pink300: "#b04464",
    pink400: "#d35674",
    pink500: "#f76e88",
    pink600: "#ff8da6",
    pink700: "#ffaec0",
    pink800: "#fecfd8",
    pink900: "#ffe5ea",
    pink950: "#fff5f7",
    //Purple Colors
    purple100: "#461360",
    purple200: "#701f9a",
    purple300: "#832bb1",
    purple400: "#9f49cc",
    purple500: "#b563e0",
    purple600: "#c88ae8",
    purple700: "#dab1f0",
    purple800: "#e7ccf5",
    purple900: "#f2e2f9",
    purple950: "#fcf5ff",
    //Green Colors
    green100: "#2b3b08",
    green200: "#425d07",
    green300: "#598006",
    green400: "#6d9f02",
    green500: "#8bc216",
    green600: "#a9d844",
    green700: "#bde26c",
    green800: "#d4f197",
    green900: "#e4f6bc",
    green950: "#f4fbe4",
    //Orange Colors
    orange100: "#562707",
    orange200: "#753217",
    orange300: "#a34915",
    orange400: "#d16014",
    orange500: "#ff7712",
    orange600: "#ff8d38",
    orange700: "#ffad71",
    orange800: "#ffc9a0",
    orange900: "#ffe2cf",
    orange950: "#fff2eb",
};
// These colors were added as we got requirement form Developers and other teams
var EXTRA_BASE_COLORS = {
    bar: "#202632",
    toddleBG1: "#f9f9fb",
    toddleBG2: "#fff6f3",
    barHover: "#2b313c",
    wordDocIcon: "#2b83fa",
    grass: "#4CA88F",
    seaweed: "#18605a",
    blueTwo: "#325164",
    seaweedTwo: "#04363d",
    lightCyan: "#D7FFFB",
    //Feedback Colors:
    success42: "#8bc316",
    error50: "#d33852",
};
exports.surfaceColors = {
    // light theme
    surfaceWhite: exports.BASE_COLORS.white,
    surfaceSubtle: exports.BASE_COLORS.neutral900,
    surfaceSubtleHover: exports.BASE_COLORS.neutral800,
    surfaceDark: exports.BASE_COLORS.neutral200,
    surfaceDisabled: exports.BASE_COLORS.neutral800,
    surfaceDefault: exports.BASE_COLORS.neutral800,
    surfaceDefaultHover: exports.BASE_COLORS.neutral700,
    surfaceHover: exports.BASE_COLORS.neutral900,
    surfaceActive: exports.BASE_COLORS.neutral700,
    surfaceSuccess: exports.BASE_COLORS.teal950,
    surfaceWarning: exports.BASE_COLORS.yellow950,
    surfaceError: exports.BASE_COLORS.pink950,
    surfaceLink: exports.BASE_COLORS.blue950,
    // dark theme
    surfaceDarkHover: exports.BASE_COLORS.neutral300,
    surfaceDarkActive: exports.BASE_COLORS.neutral400,
    surfaceDarkDisabled: exports.BASE_COLORS.neutral300,
    surfaceOnSelected: exports.BASE_COLORS.neutral200,
    surfaceOnSuccess: exports.BASE_COLORS.teal400,
    surfaceOnWarning: exports.BASE_COLORS.yellow400,
    surfaceOnError: exports.BASE_COLORS.red52,
    surfaceOnLink: exports.BASE_COLORS.blue400,
};
exports.interactionColors = {
    // light theme
    interactiveOneDefault: exports.BASE_COLORS.red52,
    interactiveOneHover: exports.BASE_COLORS.red42,
    interactiveTwoDefault: exports.BASE_COLORS.blue400,
    interactiveTwoHover: exports.BASE_COLORS.blue300,
    interactiveThreeDefault: exports.BASE_COLORS.violet500,
    interactiveThreeHover: exports.BASE_COLORS.violet400,
    interactiveFourDefault: exports.BASE_COLORS.neutral200,
    interactiveFourHover: exports.BASE_COLORS.black,
    // dark theme
    interactiveSuccessDefault: exports.BASE_COLORS.red52,
    interactiveSuccessHover: exports.BASE_COLORS.red42,
    interactiveWarningDefault: exports.BASE_COLORS.yellow400,
    interactiveWarningHover: exports.BASE_COLORS.yellow300,
    interactiveErrorDefault: exports.BASE_COLORS.red66,
    interactiveErrorHover: exports.BASE_COLORS.red52,
    interactiveInformationDefault: exports.BASE_COLORS.blue400,
    interactiveInformationHover: exports.BASE_COLORS.blue300,
};
exports.textColors = {
    // light theme
    textDefault: exports.BASE_COLORS.neutral200,
    textCritical: exports.BASE_COLORS.red52,
    textSuccess: exports.BASE_COLORS.teal400,
    textWarning: exports.BASE_COLORS.yellow400,
    textLink: exports.BASE_COLORS.blue400,
    textSubtle: exports.BASE_COLORS.neutral400,
    textDisabled: exports.BASE_COLORS.neutral500,
    textOn: exports.BASE_COLORS.white,
    textPlaceholder: exports.BASE_COLORS.neutral500,
    //dark theme
    textOnDefault: exports.BASE_COLORS.neutral700,
    textOnSubtle: exports.BASE_COLORS.neutral500,
    textOnDisabled: exports.BASE_COLORS.neutral400,
    textOnPlaceholder: exports.BASE_COLORS.neutral400,
    textOnSuccess: exports.BASE_COLORS.teal500,
    textOnWarning: exports.BASE_COLORS.yellow500,
    textOnCritical: exports.BASE_COLORS.red66,
    textOnLink: exports.BASE_COLORS.blue500,
};
exports.iconColors = {
    // light theme
    iconDefault: exports.BASE_COLORS.neutral200,
    iconSubtle: exports.BASE_COLORS.neutral400,
    iconHover: exports.BASE_COLORS.black,
    iconActive: exports.BASE_COLORS.neutral200,
    iconDisabled: exports.BASE_COLORS.neutral500,
    iconOn: exports.BASE_COLORS.white,
    // dark theme
    iconOnDefault: exports.BASE_COLORS.neutral700,
    iconOnSubtle: exports.BASE_COLORS.neutral500,
    iconOnHover: exports.BASE_COLORS.neutral900,
    iconOnActive: exports.BASE_COLORS.white,
    iconOnDisabled: exports.BASE_COLORS.neutral400,
};
exports.iconStateColors = {
    // light theme
    iconSuccess: exports.BASE_COLORS.teal400,
    iconWarning: exports.BASE_COLORS.yellow400,
    iconCritical: exports.BASE_COLORS.red52,
    iconLink: exports.BASE_COLORS.blue400,
    // dark theme
    iconOnSuccess: exports.BASE_COLORS.teal500,
    iconOnWarning: exports.BASE_COLORS.yellow500,
    iconOnCritical: exports.BASE_COLORS.red66,
    iconOnLink: exports.BASE_COLORS.blue500,
};
exports.borderColors = {
    // light theme
    borderDefault: exports.BASE_COLORS.neutral600,
    borderSubtle: exports.BASE_COLORS.neutral700,
    borderDarkSubtle: exports.BASE_COLORS.neutral400,
    borderHover: exports.BASE_COLORS.neutral500,
    borderActive: exports.BASE_COLORS.neutral300,
    borderSuccess: exports.BASE_COLORS.teal500,
    borderWarning: exports.BASE_COLORS.yellow400,
    borderCritical: exports.BASE_COLORS.red66,
    borderLink: exports.BASE_COLORS.blue500,
    borderDarkHover: exports.BASE_COLORS.black,
    borderSelected: exports.BASE_COLORS.blue400,
    // dark theme
    borderDark: exports.BASE_COLORS.neutral300,
    borderOn: exports.BASE_COLORS.neutral400,
    borderOnSubtle: exports.BASE_COLORS.neutral300,
    borderOnDefault: exports.BASE_COLORS.neutral400,
    borderOnActive: exports.BASE_COLORS.neutral600,
    borderOnSelected: exports.BASE_COLORS.blue500,
    borderOnHover: exports.BASE_COLORS.neutral400,
    borderOnSuccess: exports.BASE_COLORS.teal500,
    borderOnWarning: exports.BASE_COLORS.yellow500,
    borderOnCritical: exports.BASE_COLORS.red66,
    borderOnLink: exports.BASE_COLORS.blue500,
};
exports.decorativeSurfaceColors = {
    decorativeSurfaceOneL: exports.BASE_COLORS.blue950,
    decorativeSurfaceOne: exports.BASE_COLORS.blue600,
    decorativeSurfaceOneD: exports.BASE_COLORS.blue300,
    decorativeSurfaceTwoL: exports.BASE_COLORS.violet950,
    decorativeSurfaceTwo: exports.BASE_COLORS.violet600,
    decorativeSurfaceTwoD: exports.BASE_COLORS.violet300,
    decorativeSurfaceThreeL: exports.BASE_COLORS.yellow950,
    decorativeSurfaceThree: exports.BASE_COLORS.yellow600,
    decorativeSurfaceThreeD: exports.BASE_COLORS.yellow300,
    decorativeSurfaceFourL: exports.BASE_COLORS.pink950,
    decorativeSurfaceFour: exports.BASE_COLORS.pink600,
    decorativeSurfaceFourD: exports.BASE_COLORS.pink300,
    decorativeSurfaceFiveL: exports.BASE_COLORS.teal950,
    decorativeSurfaceFive: exports.BASE_COLORS.teal600,
    decorativeSurfaceFiveD: exports.BASE_COLORS.teal300,
};
exports.global_colors = __assign(__assign({}, exports.BASE_COLORS), EXTRA_BASE_COLORS);
exports.colors = __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({}, exports.BASE_COLORS), EXTRA_BASE_COLORS), exports.textColors), exports.iconColors), exports.iconStateColors), exports.borderColors), exports.surfaceColors), exports.interactionColors), exports.decorativeSurfaceColors);
