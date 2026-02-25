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
import cx from "classnames";
import _ from "lodash";
import { Label } from "../../components/Label";
import { getBrowserInfo } from "../../Utils/commonHelpers";
const DEFAULT_ORDERED_BULLET_STYLES = ["decimal", "lower-alpha", "lower-roman"];
const DEFAULT_UNORDERED_BULLET_STYLES = ["disc", "circle", "square"];
const IS_SAFARI = getBrowserInfo().isSafari;
const getItemByKey = (key, data) => {
    return data.find((item) => item.key === key);
};
const getDefaultBulletsBasedOnType = (type) => {
    return type === "ordered"
        ? DEFAULT_ORDERED_BULLET_STYLES
        : DEFAULT_UNORDERED_BULLET_STYLES;
};
const fontWeightClassMap = {
    normal: "text-body",
    bold: "text-label",
};
const fontColorClassMap = {
    primary: "text-primary",
    secondary: "text-secondary",
};
const ListItem = (props) => {
    var _a, _b;
    const { currentItem, type, level } = props, rest = __rest(props, ["currentItem", "type", "level"]);
    const { fontWeight = "normal", fontColor = "primary" } = currentItem;
    if (!(currentItem === null || currentItem === void 0 ? void 0 : currentItem.value))
        return null;
    const hasChildren = _.get(currentItem, "children.length", 0) > 0;
    const listItemClasses = cx((_a = fontWeightClassMap[fontWeight]) !== null && _a !== void 0 ? _a : "text-body", (_b = fontColorClassMap[fontColor]) !== null && _b !== void 0 ? _b : "text-primary");
    const valueListClasses = cx({ "mb-2": hasChildren }, "inline-block align-top", type === "ordered" && !IS_SAFARI && "pl-1", IS_SAFARI && "-ml-1");
    return (React.createElement("li", { className: listItemClasses },
        React.createElement("span", { className: valueListClasses, dangerouslySetInnerHTML: {
                __html: currentItem.value,
            } }),
        hasChildren ? (React.createElement(ListView, Object.assign({}, rest, { type: type, level: level + 1, keys: currentItem.children }))) : null));
};
const ListView = (props) => {
    const { keys = [], data, level, listMarkers = [], indentation, type = "ordered", } = props;
    const bullet = listMarkers[level % listMarkers.length];
    const _indentation = level === 0 ? 0 : indentation;
    const listTagStyles = cx("flex flex-col gap-2", {
        "ml-5": IS_SAFARI && level === 0,
        "ml-4": !IS_SAFARI && level === 0,
    });
    const ListTag = type === "ordered" ? "ol" : "ul";
    return (React.createElement(ListTag, { className: listTagStyles, style: {
            listStyleType: bullet,
            paddingLeft: `${_indentation}px`,
        } }, keys.map((key) => {
        const currentItem = getItemByKey(key, data);
        if (!currentItem)
            return null;
        return React.createElement(ListItem, Object.assign({ key: key, currentItem: currentItem }, props));
    })));
};
const TextList = ({ data, rootKey = "root", listMarkers = [], indentation = 20, type = "ordered", label = "", labelSuffix, subText = "", }) => {
    const rootItem = getItemByKey(rootKey, data);
    if (!rootItem)
        return null;
    const defaultBulletStyle = listMarkers.length > 0 ? listMarkers : getDefaultBulletsBasedOnType(type);
    const textListWrapperClasses = cx("w-full flex flex-col gap-2", "whitespace-normal");
    return (React.createElement("div", { className: textListWrapperClasses, "data-ds-version": "2.0" },
        label && React.createElement(Label, { label: label, subText: subText, suffix: labelSuffix }),
        React.createElement(ListView, { keys: rootItem.children, level: 0, listMarkers: defaultBulletStyle, indentation: indentation, data: data, type: type })));
};
export { TextList };
//# sourceMappingURL=TextList.js.map