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
import React from "react";
import { useDSContext } from "../../Utils/DSContext";
import { escapeRegExp } from "../../Utils/commonHelpers";
import cx from "classnames";
const textSizeMap = {
    small: "text-label-s",
    medium: "text-label",
    large: "text-label-l",
};
const MatchingText = (props) => {
    const { searchText, size, text } = props;
    const escapedSearchText = escapeRegExp(searchText);
    const searchTextRegex = new RegExp(escapedSearchText, "i");
    const matchingStringLength = searchText.length;
    const startIndex = text.search(searchTextRegex);
    const nonMatchingFirstPart = text.substr(0, startIndex);
    const matchingPart = text.substr(startIndex, matchingStringLength);
    const nonMatchingSecondPart = text.substr(startIndex + matchingStringLength);
    return (React.createElement(React.Fragment, null,
        `${nonMatchingFirstPart}`,
        React.createElement("span", { className: !size ? "text-label-2" : textSizeMap[size] }, matchingPart),
        `${nonMatchingSecondPart}`));
};
const MatchingTextV2 = (props) => {
    const { searchText, text, size = "medium" } = props;
    const escapedSearchText = escapeRegExp(searchText);
    const regex = new RegExp(`(${escapedSearchText})`, "i");
    const match = regex.exec(text);
    if (!match) {
        return React.createElement(React.Fragment, null, text);
    }
    const startIndex = match.index;
    const matchingPart = match[0];
    const nonMatchingFirstPart = text.slice(0, startIndex);
    const nonMatchingSecondPart = text.slice(startIndex + matchingPart.length);
    const matchedPartClassName = cx("text-semantic-info", textSizeMap[size]);
    return (React.createElement(React.Fragment, null,
        nonMatchingFirstPart,
        React.createElement("span", { className: matchedPartClassName }, matchingPart),
        nonMatchingSecondPart));
};
const MatchingTextSelector = (_a) => {
    var _b;
    var { dsVersion } = _a, rest = __rest(_a, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_b = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _b !== void 0 ? _b : "1.0";
    if (finalDsVersion === "1.0") {
        return React.createElement(MatchingText, Object.assign({}, rest));
    }
    return React.createElement(MatchingTextV2, Object.assign({}, rest));
};
MatchingTextSelector.displayName = "MatchingText";
export { MatchingTextSelector as MatchingText };
//# sourceMappingURL=MatchingText.js.map