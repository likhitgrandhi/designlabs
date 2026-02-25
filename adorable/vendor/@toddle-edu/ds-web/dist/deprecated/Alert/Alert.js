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
import React, { useState } from "react";
import cx from "classnames";
import { InformationFilled, TickCircleFilled, WarningCircleFilled, WarningTriangleFilled, CloseOutlined, } from "@toddle-edu/ds-icons";
import { IconButton } from "../Button/IconButton";
import { Checkbox } from "../Checkbox";
import { getTestId, noop, splitLegacyProps } from "../../Utils/commonHelpers";
import { AlertV2 } from "../../components/Alert";
import { useDSContext } from "../../Utils/DSContext";
const alertTypeIconMapping = {
    info: React.createElement(InformationFilled, { variant: "link" }),
    error: React.createElement(WarningTriangleFilled, { variant: "critical" }),
    warning: React.createElement(WarningCircleFilled, { variant: "warning" }),
    success: React.createElement(TickCircleFilled, { variant: "success" }),
};
const containerClassColorMapping = {
    info: "bg-surfaceLink",
    error: "bg-toddleBG2",
    warning: "bg-surfaceWarning",
    success: "bg-surfaceSuccess",
};
const AlertTypeCheckboxColorMapping = {
    info: {
        background: "#008392",
        hover: "#016273",
    },
    error: {
        background: "#d33852",
        hover: "#af273e",
    },
    warning: {
        background: "#c28200",
        hover: "#9F6D00",
    },
    success: {
        background: "#23856d",
        hover: "#1c725d",
    },
};
const Alert = (props) => {
    const { type = "info", showIcon = true, title, message, isClosable = false, disabled = false, isChecked = false, onClose = noop, onChange, actionElement, actionElementPosition = "right", testId, style = {}, } = props;
    const [checked, setIsChecked] = useState(isChecked);
    const containerClass = cx("flex p-4 rounded-2", containerClassColorMapping[type]);
    const alertBodyClass = cx("grow", {
        "ml-2": showIcon || onChange,
    });
    const alertTitleClass = "text-label-3 line-height-20";
    const alertMsgClass = "line-height-20 text-body-2";
    const onClick = (e) => {
        setIsChecked(!checked);
        onChange && onChange(e);
    };
    const actionElementRenderer = actionElement &&
        React.cloneElement(actionElement, {
            size: "medium",
        });
    return (React.createElement("div", { "data-ds-version": "1.0", className: containerClass, role: "alert", style: style },
        React.createElement("div", { className: "flex w-full" },
            (showIcon || onChange) && (React.createElement("span", { className: "w-5 h-5" }, onChange ? (React.createElement(Checkbox, { isChecked: checked, onChange: disabled ? noop : onClick, color: AlertTypeCheckboxColorMapping[type], inputClassName: disabled ? "cursor-not-allowed" : "", testId: getTestId({ testId: testId, appendText: "alert" }) })) : (alertTypeIconMapping[type]))),
            React.createElement("div", { dir: "auto", className: alertBodyClass },
                title && React.createElement("span", { className: alertTitleClass }, title),
                React.createElement("div", { className: alertMsgClass }, message),
                actionElementPosition === "bottom" && actionElementRenderer),
            (actionElement || isClosable) && (React.createElement("span", { className: "flex items-start gap-2 ml-2" },
                actionElementPosition === "right" && actionElementRenderer,
                isClosable && (React.createElement(IconButton, { icon: React.createElement(CloseOutlined, { variant: "subtle" }), size: "small", variant: "plain", onClick: onClose, isCompact: true, testId: getTestId({
                        testId: testId,
                        appendText: "alert-close",
                    }) })))))));
};
const AlertSelector = (props) => {
    var _a;
    const { dsVersion } = props, rest = __rest(props, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_a = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _a !== void 0 ? _a : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0") {
        return React.createElement(AlertV2, Object.assign({}, propsWithoutLegacy));
    }
    return React.createElement(Alert, Object.assign({}, propsWithoutLegacy, legacyProps));
};
export { AlertSelector as Alert };
//# sourceMappingURL=Alert.js.map