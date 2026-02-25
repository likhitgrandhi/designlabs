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
import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle, useCallback, useMemo, } from "react";
import cx from "classnames";
import { uniqueId } from "lodash";
import { MentionsInput, Mention, mapPlainTextIndex, findStartOfMentionInPlainText, getMentions, } from "@toddle-edu/react-mentions";
import { STYLES, CONFIG, IMAGE_WIDTH, MEDIA_CARD_WIDTH, TRIGGER, displayTransform, getSortedOptions, setScroll, } from "./Utils";
import { Avatar } from "../Avatar";
import { Button } from "../Button";
import { IconButton } from "../Button/IconButton";
import { ChevronRightOutlined, ChevronLeftOutlined, SendFilled, TickLargeOutlined, CloseOutlined, AiOutlined, } from "@toddle-edu/ds-icons";
import { MediaCardContainer } from "./MediaCardContainer";
import _ from "lodash";
import { getTestId, noop, splitLegacyProps } from "../../Utils/commonHelpers";
import { useTranslation } from "../../Utils/DSContext";
import { ChatBarV2 } from "../../components/ChatBar";
import { useDSContext } from "../../Utils/DSContext";
const ChatBar = forwardRef((_a, ref) => {
    var _b;
    var { mode = "view", attachments = [], onDeleteClick = noop, initialValue = "", isUploading = false, isVisible = true, actionItems = null, options = [], onSend = noop, onMentionActive = noop, onCancelClick = noop, onChange = noop, onClickMediaCard = noop, enableChatPanel = false, focus = false, replyContainer, lang, scrollTarget, suggestionsPortalHost, sendOnEnter = false, containerStyle = {}, metaData, chatPanelRef, plugins, testId, customChatContainer, id: propChatBarId } = _a, rest = __rest(_a, ["mode", "attachments", "onDeleteClick", "initialValue", "isUploading", "isVisible", "actionItems", "options", "onSend", "onMentionActive", "onCancelClick", "onChange", "onClickMediaCard", "enableChatPanel", "focus", "replyContainer", "lang", "scrollTarget", "suggestionsPortalHost", "sendOnEnter", "containerStyle", "metaData", "chatPanelRef", "plugins", "testId", "customChatContainer", "id"]);
    const t = useTranslation(lang);
    const { placeholder = t("chatbar_placeholder") } = rest;
    const [value, setValue] = useState(initialValue);
    const [isComposing, setIsComposing] = useState(false);
    const [mentions, setMentions] = useState([]);
    const [send, disableSend] = useState(value || attachments.length ? false : true);
    const chatBarId = useMemo(() => {
        const new_id = propChatBarId !== null && propChatBarId !== void 0 ? propChatBarId : _.uniqueId("toddle-chat-panel_");
        return new_id;
    }, [propChatBarId]);
    let inputRef = useRef(null);
    const actionContainerRef = useRef(null);
    const chatPanelInputRef = useRef(null);
    const [startCard, setStartCard] = useState(0);
    const [stack, setStack] = useState([[0, 0]]);
    const [leftScroll, setLeftScroll] = useState("none");
    const [rightScroll, setRightScroll] = useState("flex");
    const [cardWidths, setCardWidths] = useState([]);
    const [sortedOptions, setSortedOptions] = useState(options);
    const [isFocused, setIsFocused] = useState(focus);
    const [openPromptBox, setOpenPromptBox] = useState(false);
    const [useIconButton, setUseIconButton] = useState(false);
    const id = uniqueId("mediaContainer_");
    const toddleAIButtonRef = useRef(null);
    /**
     * returns whether the string contains non whitespace characters only or not
     * @param str string input value
     * @returns boolean true if string contains non whitespace characters
     */
    const isValidInputString = (str) => {
        return str.length > 0 && str.trim().length > 0;
    };
    useEffect(() => {
        if (!inputRef)
            return;
        const element = inputRef.current;
        const unicodeBidi = element === null || element === void 0 ? void 0 : element.style.unicodeBidi;
        if (!unicodeBidi) {
            if (!enableChatPanel)
                element.style.unicodeBidi = "plaintext";
        }
    });
    useEffect(() => {
        if (!actionContainerRef.current)
            return;
        try {
            const resizeObserver = new ResizeObserver(() => {
                var _a, _b;
                const actionContainerWidth = (_b = (_a = actionContainerRef.current) === null || _a === void 0 ? void 0 : _a.offsetWidth) !== null && _b !== void 0 ? _b : 314;
                setUseIconButton(actionContainerWidth < 314);
            });
            resizeObserver.observe(actionContainerRef.current);
            return () => {
                if (!actionContainerRef.current)
                    return;
                resizeObserver.unobserve(actionContainerRef.current);
            };
        }
        catch (error) { }
    }, []);
    useEffect(() => {
        var _a, _b;
        if (focus) {
            (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
            setIsFocused(true);
        }
        else {
            (_b = inputRef.current) === null || _b === void 0 ? void 0 : _b.blur();
            setIsFocused(false);
        }
    }, [focus]);
    // Sorting suggestions on based on roles
    useEffect(() => {
        const sortedOptions = getSortedOptions(options);
        setSortedOptions(sortedOptions || []);
    }, [options]);
    useEffect(() => {
        var _a;
        if (initialValue.length > 0) {
            (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        }
        if (!enableChatPanel)
            setValue(initialValue);
    }, [initialValue]);
    useEffect(() => {
        const list = [];
        for (let i = 0; i < attachments.length; i++) {
            if (attachments[i].type == "IMAGE") {
                list.push(IMAGE_WIDTH);
            }
            else {
                list.push(MEDIA_CARD_WIDTH);
            }
        }
        setCardWidths(list);
        const scroll = setScroll(id);
        setLeftScroll(scroll[0]);
        setRightScroll(scroll[1]);
        isValidInputString(value) || attachments.length
            ? disableSend(false)
            : disableSend(true);
    }, [attachments]);
    useEffect(() => {
        const scroll = setScroll(id);
        setLeftScroll(scroll[0]);
        setRightScroll(scroll[1]);
    }, [startCard]);
    useEffect(() => {
        setTimeout(() => {
            const element = document.getElementById("customSuggestionContainer");
            if (element) {
                onMentionActive(true);
            }
            else {
                onMentionActive(false);
            }
        }, 200);
    }, [value]);
    useImperativeHandle(ref, () => ({
        handleInsert(param) {
            var _a, _b, _c, _d;
            const start = mapPlainTextIndex(value, CONFIG, ((_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.selectionStart) || 0, "START");
            const end = mapPlainTextIndex(value, CONFIG, ((_b = inputRef.current) === null || _b === void 0 ? void 0 : _b.selectionEnd) || 0, "START");
            const preChar = value.charAt(start - 1);
            const pre = /\s/.test(preChar) || !preChar ? "" : param == "@" ? " " : "";
            const postChar = value.charAt(end);
            const post = /\s/.test(postChar) || !postChar ? "" : param == "@" ? " " : "";
            const id = param;
            const beginning = findStartOfMentionInPlainText(value, CONFIG, (_c = inputRef.current) === null || _c === void 0 ? void 0 : _c.selectionStart) || ((_d = inputRef.current) === null || _d === void 0 ? void 0 : _d.selectionStart);
            const pos = beginning + pre.length + id.length;
            const newValue = value.substring(0, start) + pre + id + post + value.substring(end);
            setValue(newValue);
            isValidInputString(newValue) || attachments.length
                ? disableSend(false)
                : disableSend(true);
            setTimeout(function () {
                var _a;
                (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus({ preventScroll: true });
                if (inputRef.current) {
                    inputRef.current.setSelectionRange(pos, pos);
                }
            }, 0);
            onChange(newValue);
        },
    }));
    const renderSuggestion = (suggestion, search, highlightedDisplay, index, focused) => {
        return (React.createElement("div", { className: "flex items-center p-2 text-textSubtle rounded-2", style: { fontWeight: 500 } },
            React.createElement(Avatar, { size: "x-small", shade: "light", name: suggestion.display, className: "mr-4 aspect-ratio-1", id: suggestion.id.toString(), src: suggestion.profile }),
            React.createElement("div", null,
                React.createElement("span", null, highlightedDisplay),
                React.createElement("span", { className: "text-textDisabled ml-1" }, suggestion.role))));
    };
    const getNextCard = (width) => {
        let widthSum = 0;
        for (let i = startCard; i < attachments.length; i++) {
            if (widthSum + cardWidths[i] + 8 > width) {
                return i;
            }
            widthSum = widthSum + cardWidths[i] + 16;
        }
        return 0;
    };
    const handleRightClick = () => {
        const element = document.getElementById(id);
        if (element) {
            const width = element === null || element === void 0 ? void 0 : element.offsetWidth;
            const cardPosition = getNextCard(width) || 0;
            let left = 0;
            setStartCard(cardPosition);
            for (let i = 0; i < cardPosition; i++) {
                left = left + cardWidths[i];
            }
            stack.push([cardPosition, left + cardPosition * 16]);
            setStack(stack);
            element.scrollLeft = left + cardPosition * 16;
        }
    };
    const handleLeftClick = () => {
        const element = document.getElementById(id);
        if (element) {
            while (stack[stack.length - 1] &&
                stack[stack.length - 1][1] >= element.scrollLeft) {
                stack.pop();
            }
        }
        const stackValue = stack[stack.length - 1];
        stackValue ? setStartCard(stackValue[0]) : null;
        if (element) {
            element.scrollLeft = stackValue ? stackValue[1] : 0;
        }
        if (stack.length > 1)
            stack.pop();
    };
    /**
     * Handles the submission of chat data when the user presses the Enter key.
     */
    const handleEnterClick = useCallback((e) => {
        var _a, _b, _c, _d, _e;
        const isSafeToSubmit = ((_a = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _a === void 0 ? void 0 : _a.isSubmitSafe) instanceof Function &&
            ((_b = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _b === void 0 ? void 0 : _b.isSubmitSafe());
        const isSubmitKeyCombo = sendOnEnter
            ? e.key === "Enter" && !e.shiftKey
            : e.key === "Enter" && e.shiftKey;
        const isInputFieldActive = ((_c = document.activeElement) === null || _c === void 0 ? void 0 : _c.id) === chatBarId;
        if (enableChatPanel &&
            isSubmitKeyCombo &&
            isInputFieldActive &&
            isSafeToSubmit &&
            !isComposing) {
            if (typeof ((_d = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _d === void 0 ? void 0 : _d.submitData) === "function") {
                e.preventDefault();
                e.stopPropagation();
                (_e = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _e === void 0 ? void 0 : _e.submitData();
            }
        }
    }, [chatPanelRef, sendOnEnter, enableChatPanel, isComposing]);
    useEffect(() => {
        chatPanelInputRef.current = document.getElementById(chatBarId);
        document.addEventListener("keydown", handleEnterClick, true);
        // Cleanup function to remove the event listener when the component unmounts
        return () => {
            document.removeEventListener("keydown", handleEnterClick, true);
        };
    }, [handleEnterClick]);
    useEffect(() => {
        const handleCompositionStart = () => {
            setIsComposing(true);
        };
        const handleCompositionEnd = () => {
            setIsComposing(false);
        };
        // Add event listeners for inputRef
        if (inputRef.current) {
            inputRef.current.addEventListener("compositionstart", handleCompositionStart);
            inputRef.current.addEventListener("compositionend", handleCompositionEnd);
        }
        // Add event listeners for chatPanelInputRef
        if (chatPanelInputRef.current) {
            chatPanelInputRef.current.addEventListener("compositionstart", handleCompositionStart);
            chatPanelInputRef.current.addEventListener("compositionend", handleCompositionEnd);
        }
        // Cleanup function to remove the event listeners when the component unmounts
        return () => {
            if (inputRef.current) {
                inputRef.current.removeEventListener("compositionstart", handleCompositionStart);
                inputRef.current.removeEventListener("compositionend", handleCompositionEnd);
            }
            if (chatPanelInputRef.current) {
                chatPanelInputRef.current.removeEventListener("compositionstart", handleCompositionStart);
                chatPanelInputRef.current.removeEventListener("compositionend", handleCompositionEnd);
            }
        };
    }, []);
    const onSendClick = (e) => {
        var _a, _b;
        e.stopPropagation();
        if (enableChatPanel) {
            if (typeof ((_a = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _a === void 0 ? void 0 : _a.submitData) === "function")
                (_b = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _b === void 0 ? void 0 : _b.submitData();
        }
        else {
            const allMentions = getMentions(value, CONFIG);
            const mentionedOptionsData = allMentions.map((mention) => ({
                id: mention.id,
                display: mention.display,
            }));
            onSend(value, _.uniqWith(mentionedOptionsData, function (user, otherUser) {
                return user.id == otherUser.id;
            }));
        }
        setValue("");
    };
    const moveCaretAtEnd = (e) => {
        const temp_value = e.target.value;
        e.target.value = "";
        e.target.value = temp_value;
    };
    const containerClass = cx("border border-borderDefault rounded-2 p-2 relative bg-white placeholder-textPlaceholder", {
        "border-borderActive": isFocused,
    }, !isVisible && "hidden");
    const attachmentScrollButtonClass = "bg-surfaceWhite absolute";
    const renderActionButtons = () => {
        if (useIconButton) {
            return (React.createElement(React.Fragment, null,
                React.createElement(IconButton, { icon: React.createElement(TickLargeOutlined, { iconWeight: "bold" }), disabled: send || isUploading, size: "small", variant: "progressive", onClick: onSendClick, testId: getTestId({ testId, appendText: "chatbar-save" }) }),
                React.createElement(IconButton, { icon: React.createElement(CloseOutlined, { iconWeight: "bold" }), size: "small", variant: "outlined-subtle", onClick: onCancelClick, testId: getTestId({ testId, appendText: "chatbar-cancel" }) })));
        }
        return (React.createElement(React.Fragment, null,
            React.createElement(Button, { disabled: send || isUploading, size: "small", variant: "progressive", onClick: onSendClick, testId: getTestId({ testId, appendText: "chatbar-save" }) }, t("save")),
            React.createElement(Button, { size: "small", variant: "outlined-subtle", onClick: onCancelClick, testId: getTestId({ testId, appendText: "chatbar-cancel" }) }, t("cancel"))));
    };
    const additionalProps = {
        ref: chatPanelRef,
        value: value,
        onChange: onChange,
        setValue: setValue,
        setMentions: setMentions,
        mentions: mentions,
        initialValue: initialValue,
        onSend: onSend,
        options: options,
        plugins: plugins,
        placeholder,
        id: chatBarId,
    };
    return (React.createElement("div", { "data-ds-version": "1.0", className: containerClass, style: containerStyle },
        replyContainer,
        enableChatPanel && customChatContainer ? (React.cloneElement(customChatContainer, additionalProps)) : (React.createElement(MentionsInput, { inputRef: inputRef, value: value, onChange: (e) => {
                setValue(e.target.value);
                // ! NOTE: the value field has been typed as React.SetStateAction<string>
                // ! as of now replacing it with string is not tested thoroughly
                // ! NEED to update this in future i.e. set type as string for dealing
                // ! with any related bugs if emerges
                isValidInputString(e.target.value) || attachments.length
                    ? disableSend(false)
                    : disableSend(true);
                onChange(e.target.value);
            }, style: STYLES, allowSpaceInQuery: true, placeholder: placeholder, suggestionsPortalHost: suggestionsPortalHost, scrollTarget: scrollTarget, allowSuggestionsAboveCursor: true, openSuggestionsAboveCursor: true, onFocus: (e) => {
                setIsFocused(true);
                moveCaretAtEnd(e);
            }, onBlur: () => {
                setIsFocused(false);
            }, onKeyDown: (e) => {
                if (sendOnEnter) {
                    if (e.key === "Enter" && !isUploading && !isComposing) {
                        if (e.shiftKey) {
                            return;
                        }
                        e.preventDefault();
                        onSendClick(e);
                    }
                }
                else {
                    if (e.key === "Enter" &&
                        e.shiftKey &&
                        !isUploading &&
                        !isComposing) {
                        e.preventDefault();
                        onSendClick(e);
                    }
                }
            } },
            React.createElement(Mention, { trigger: TRIGGER, data: sortedOptions, className: "mentions__mention", displayTransform: displayTransform, regex: "/@\\[(.+?)\\]\\((.+?)\\)/", appendSpaceOnAdd: true, renderSuggestion: renderSuggestion }))),
        React.createElement(MediaCardContainer, { id: id, attachments: attachments, onDeleteClick: onDeleteClick, onClickMediaCard: onClickMediaCard, testId: getTestId({ testId, appendText: "chatbar" }) }),
        React.createElement("div", { className: "flex gap-1", ref: actionContainerRef },
            mode === "edit" ? (React.createElement(React.Fragment, null,
                renderActionButtons(),
                React.createElement("span", { className: "mx-1 h-8", style: { borderRight: "1px solid #EBEBEB" } }))) : (React.createElement(IconButton, { icon: React.createElement(SendFilled, null), disabled: send || isUploading, size: "small", variant: "progressive", onClick: onSendClick, testId: getTestId({ testId, appendText: "chatbar-send" }) })),
            actionItems,
            enableChatPanel && ((_b = plugins === null || plugins === void 0 ? void 0 : plugins.ai) === null || _b === void 0 ? void 0 : _b.isEnabled) && (React.createElement(IconButton, { ref: toddleAIButtonRef, size: "small", variant: "plain", icon: React.createElement("div", { className: "h-7 w-7 p-1 bg-surfaceLink rounded-1 shrink-0" },
                    React.createElement(AiOutlined, { variant: "link" })), onClick: (e) => {
                    var _a;
                    // setOpenPromptBox(!openPromptBox);
                    (_a = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _a === void 0 ? void 0 : _a.openPromptBox();
                }, testId: getTestId({ testId, appendText: "chatbar-toddleAI" }) }))),
        React.createElement(IconButton, { onClick: handleLeftClick, icon: React.createElement(ChevronLeftOutlined, null), size: "x-small", variant: "outlined-subtle", className: cx(attachmentScrollButtonClass, "-left-3"), isActivated: isFocused, style: {
                bottom: "68px",
                display: leftScroll,
            }, testId: getTestId({ testId, appendText: "media-left" }) }),
        React.createElement(IconButton, { onClick: handleRightClick, icon: React.createElement(ChevronRightOutlined, null), size: "x-small", variant: "outlined-subtle", className: cx(attachmentScrollButtonClass, "-right-3"), isActivated: isFocused, style: {
                bottom: "68px",
                display: rightScroll,
            }, testId: getTestId({ testId, appendText: "media-right" }) })));
});
const ChatBarSelector = forwardRef((_a, ref) => {
    var _b;
    var { dsVersion } = _a, rest = __rest(_a, ["dsVersion"]);
    const { dsVersion: contextDsVersion } = useDSContext();
    const finalDsVersion = (_b = dsVersion !== null && dsVersion !== void 0 ? dsVersion : contextDsVersion) !== null && _b !== void 0 ? _b : "1.0";
    const { legacyProps, propsWithoutLegacy } = splitLegacyProps(rest);
    if (finalDsVersion === "2.0")
        return React.createElement(ChatBarV2, Object.assign({}, propsWithoutLegacy, { ref: ref }));
    return (React.createElement(ChatBar, Object.assign({}, propsWithoutLegacy, { ref: ref }, legacyProps)));
});
ChatBar.displayName = "ChatBar";
ChatBarSelector.displayName = "ChatBar";
export { ChatBarSelector as ChatBar };
//# sourceMappingURL=ChatBar.js.map