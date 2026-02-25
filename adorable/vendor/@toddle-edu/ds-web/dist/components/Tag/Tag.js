import React, { useMemo, useRef } from "react";
import cx from "classnames";
import { CloseOutlined } from "@toddle-edu/ds-icons";
import { Tooltip } from "../../deprecated/Tooltip";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { getTestId, noop } from "../../Utils/commonHelpers";
import _ from "lodash";
const IconButtonSizeMap = {
    large: "xx-small",
    medium: "xxx-small",
    small: "xxxx-small",
};
const PrefixAvatarSizeMap = {
    large: "x-small",
    medium: "xx-small",
    small: "xxx-small",
};
const SvgColorMapping = {
    neutral: "!text-tag-foreground-neutral",
    violet: "!text-tag-foreground-violet",
    blue: "!text-tag-foreground-blue",
    yellow: "!text-tag-foreground-yellow",
    pink: "!text-tag-foreground-pink",
    teal: "!text-tag-foreground-teal",
    orange: "!text-tag-foreground-orange",
    green: "!text-tag-foreground-green",
    purple: "!text-tag-foreground-purple",
    red: "!text-tag-foreground-red",
};
export const TagV2 = (props) => {
    const { size = "medium", color = "neutral", children, prefix, onClose, onClick, shouldTruncate = true, type = "filled", isDisabled = false, isSelected = false, shouldStopPropagation = false, testId, 
    //eslint-disable-next-line
    onMouseEnter, 
    //eslint-disable-next-line
    onMouseLeave, 
    //eslint-disable-next-line
    onFocus, onCloseMouseDown = noop, width, maxWidth, "aria-label": ariaLabel, "aria-describedby": ariaDescribedby, "aria-labelledby": ariaLabelledby, showTooltipArrow = false, } = props;
    const isOnClickFunction = _.isFunction(onClick);
    const childrenRef = useRef(null);
    const showTooltipOnChildren = useTooltipVisibilityObserver({
        elementRef: childrenRef,
    });
    const isPrefixValidReactElement = React.isValidElement(prefix);
    const prefixIsAvatar = (prefix === null || prefix === void 0 ? void 0 : prefix.type.displayName) === "Avatar";
    const isSelectedOrOutlined = isSelected || type === "outlined";
    const tagStyleMap = {
        large: "text-body-l rounded-1.5 gap-1.5",
        medium: "text-body rounded-1 gap-1.5",
        small: "text-body-s rounded-0.75 gap-1",
    };
    const filledTagPaddingMap = {
        large: cx("p-0.5 pr-2", { "pl-2": !prefixIsAvatar }),
        medium: cx("p-0.5 pr-1.5", { "pl-1.5": !prefixIsAvatar }),
        small: cx("p-0.5 pr-1", { "pl-1": !prefixIsAvatar }),
    };
    const selectedOrOutlinedTagPaddingMap = {
        large: cx("py-0.25 pr-[7px]", { "pl-[7px]": !prefixIsAvatar }),
        medium: cx("p-0.25 pr-[5px]", { "pl-[5px]": !prefixIsAvatar }),
        small: cx("p-0.25 pr-[3px]", { "pl-[3px]": !prefixIsAvatar }),
    };
    const neutralTagStyle = cx("text-tag-foreground-neutral", {
        "bg-tag-background-neutral-default": type === "filled",
        "hover:bg-tag-background-neutral-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-neutral": isSelected,
    });
    const tealTagStyle = cx("text-tag-foreground-teal", {
        "bg-tag-background-teal-default": type === "filled",
        "hover:bg-tag-background-teal-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-teal": isSelected,
    });
    const blueTagStyle = cx("text-tag-foreground-blue", {
        "bg-tag-background-blue-default": type === "filled",
        "hover:bg-tag-background-blue-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-blue": isSelected,
    });
    const violetTagStyle = cx("text-tag-foreground-violet", {
        "bg-tag-background-violet-default": type === "filled",
        "hover:bg-tag-background-violet-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-violet": isSelected,
    });
    const yellowTagStyle = cx("text-tag-foreground-yellow", {
        "bg-tag-background-yellow-default": type === "filled",
        "hover:bg-tag-background-yellow-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-yellow": isSelected,
    });
    const pinkTagStyle = cx("text-tag-foreground-pink", {
        "bg-tag-background-pink-default": type === "filled",
        "hover:bg-tag-background-pink-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-pink": isSelected,
    });
    const orangeTagStyle = cx("text-tag-foreground-orange", {
        "bg-tag-background-orange-default": type === "filled",
        "hover:bg-tag-background-orange-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-orange": isSelected,
    });
    const redTagStyle = cx("text-tag-foreground-red", {
        "bg-tag-background-red-default": type === "filled",
        "hover:bg-tag-background-red-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-red": isSelected,
    });
    const greenTagStyle = cx("text-tag-foreground-green", {
        "bg-tag-background-green-default": type === "filled",
        "hover:bg-tag-background-green-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-green": isSelected,
    });
    const purpleTagStyle = cx("text-tag-foreground-purple", {
        "bg-tag-background-purple-default": type === "filled",
        "hover:bg-tag-background-purple-hover": !isDisabled && isOnClickFunction && type === "filled",
        "border-1 border-tag-foreground-purple": isSelected,
    });
    const TagColorStyleMap = {
        neutral: neutralTagStyle,
        teal: tealTagStyle,
        blue: blueTagStyle,
        violet: violetTagStyle,
        yellow: yellowTagStyle,
        pink: pinkTagStyle,
        orange: orangeTagStyle,
        red: redTagStyle,
        green: greenTagStyle,
        purple: purpleTagStyle,
    };
    const getCursorStyle = useMemo(() => {
        if (isDisabled)
            return "cursor-not-allowed opacity-40";
        if (isOnClickFunction)
            return "cursor-pointer";
        return "cursor-default";
    }, [isDisabled, isOnClickFunction]);
    const prefixIconStyle = cx("group-hover:bg-transparent border-none", SvgColorMapping[color]);
    const containerClass = cx("flex justify-between w-max max-w-full items-center group keyboard-focus-ring text-left", tagStyleMap[size], TagColorStyleMap[color], isSelectedOrOutlined
        ? selectedOrOutlinedTagPaddingMap[size]
        : filledTagPaddingMap[size], {
        truncate: shouldTruncate,
        "border-1 border-primary": type === "outlined" && !isSelected,
    }, getCursorStyle);
    const getTabIndex = () => {
        if (isDisabled || !isOnClickFunction)
            return -1;
        return 0;
    };
    const getOnCloseTabIndex = () => {
        if (!(isOnClickFunction || _.isFunction(onClose)) || isDisabled)
            return;
        return 0;
    };
    const getAriaLabel = () => {
        if (ariaLabel)
            return ariaLabel;
        if (typeof children === "string")
            return children;
        return undefined;
    };
    const WrapperElement = isOnClickFunction ? "button" : "span";
    return (React.createElement(WrapperElement, { "data-ds-version": "2.0", className: containerClass, "data-test-id": getTestId({ testId, appendText: "tag" }), "aria-label": getAriaLabel(), "aria-describedby": ariaDescribedby, "aria-labelledby": ariaLabelledby, disabled: isDisabled, onClick: (event) => {
            if (shouldStopPropagation)
                event.stopPropagation();
            if (isDisabled || !_.isFunction(onClick)) {
                return;
            }
            onClick(event);
        }, tabIndex: getTabIndex(), onKeyDown: (event) => {
            if (event.key === "Enter") {
                if (shouldStopPropagation)
                    event.stopPropagation();
                if (isDisabled || !_.isFunction(onClick)) {
                    return;
                }
                onClick(event);
            }
        }, onMouseEnter: onMouseEnter, onMouseLeave: onMouseLeave, onFocus: onFocus, style: { width: width, maxWidth: maxWidth } },
        isPrefixValidReactElement &&
            React.cloneElement(prefix, {
                className: cx("shrink-0", { [prefixIconStyle]: !prefixIsAvatar }),
                size: prefixIsAvatar
                    ? PrefixAvatarSizeMap[size]
                    : IconButtonSizeMap[size],
            }),
        React.createElement(Tooltip, { overlayInnerStyle: { maxWidth: "320px" }, dsVersion: "2.0", tooltip: React.createElement("span", { className: "whitespace-normal" }, children), showArrow: showTooltipArrow, visible: showTooltipOnChildren },
            React.createElement("span", { dir: "auto", className: cx("break-words flex-1", {
                    truncate: shouldTruncate,
                }), ref: childrenRef }, children)),
        onClose && (React.createElement(CloseOutlined, { "aria-roledescription": "button", "aria-label": "close tag", "aria-hidden": false, variant: "subtle", size: IconButtonSizeMap[size], className: cx("flex-shrink-0 keyboard-focus-ring rounded-1 outline-none", isDisabled ? "cursor-not-allowed" : "cursor-pointer"), tabIndex: getOnCloseTabIndex(), onClick: (event) => {
                if (!isDisabled) {
                    event.stopPropagation();
                    onClose(event);
                }
            }, onMouseDown: onCloseMouseDown, onKeyDown: (event) => {
                if (event.key === "Enter" && !isDisabled) {
                    event.stopPropagation();
                    onClose(event);
                }
            }, "data-test-id": getTestId({ testId, appendText: "tag-close-button" }) }))));
};
//# sourceMappingURL=Tag.js.map