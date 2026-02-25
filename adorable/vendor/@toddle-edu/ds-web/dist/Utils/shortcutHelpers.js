import _ from "lodash";
const getUserAgent = () => {
    return (_.get(window, "navigator.userAgent", undefined) ||
        _.get(navigator, "userAgent") ||
        _.get(navigator, "vendor") ||
        _.get(window, "opera"));
};
const isMac = () => {
    const userAgent = getUserAgent();
    return (_.includes(userAgent, "Macintosh") ||
        _.includes(userAgent, "Mac OS X") ||
        _.includes(userAgent, "AppleWebKit") ||
        (!!userAgent && userAgent.match(/(iPad)|(iPhone)|(iPod)/i)));
};
const KEY_SYMBOLS = {
    mac: {
        meta: "\u2318",
        shift: "\u21E7",
        ctrl: "\u2303",
        alt: "\u2325", // Alt
    },
    nonMac: {
        meta: "\u229E",
        shift: "\u2318",
        ctrl: "\u2318",
        alt: "\u2387", // Alt
    },
};
const SPECIAL_KEYS = {
    Enter: "\u23CE",
    Escape: "Esc",
    PageUp: "PgUp",
    PageDown: "PgDown",
    Slash: "/",
};
const getPlatformKeySymbols = (isMac) => {
    return isMac ? KEY_SYMBOLS.mac : KEY_SYMBOLS.nonMac;
};
const getShortcutSymbols = ({ metaKey, shiftKey, ctrlKey, altKey }, keySymbols) => {
    let shortcutSymbols = "";
    if (metaKey)
        shortcutSymbols += keySymbols.meta;
    if (shiftKey)
        shortcutSymbols += keySymbols.shift;
    if (ctrlKey)
        shortcutSymbols += keySymbols.ctrl;
    if (altKey)
        shortcutSymbols += keySymbols.alt;
    return shortcutSymbols;
};
const getShortcutCode = (shortcut) => {
    const { code } = shortcut;
    const keySymbols = getPlatformKeySymbols(isMac());
    const shortcutSymbols = getShortcutSymbols(shortcut, keySymbols);
    const keySymbol = SPECIAL_KEYS[code] || (code === null || code === void 0 ? void 0 : code.slice(-1));
    return `${shortcutSymbols}${keySymbol}`;
};
export { getShortcutCode };
//# sourceMappingURL=shortcutHelpers.js.map