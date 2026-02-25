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
import _, { uniqueId } from "lodash";
import { MentionsInput, Mention, mapPlainTextIndex, findStartOfMentionInPlainText, getMentions, } from "@toddle-edu/react-mentions";
import { STYLES, CONFIG, IMAGE_WIDTH, MEDIA_CARD_WIDTH, TRIGGER, displayTransform, getSortedOptions, WrapperElement, } from "./Utils";
import { Avatar } from "../../deprecated/Avatar";
import { Button, IconButton } from "../../deprecated/Button";
import { SendFilled, TickLargeOutlined, CloseOutlined, AiOutlined, } from "@toddle-edu/ds-icons";
import { MediaCardContainerV2, } from "./MediaCardContainer";
import { getTestId, noop } from "../../Utils/commonHelpers";
import { useTranslation } from "../../Utils/DSContext";
import useTooltipVisibilityObserver from "../../hooks/useTooltipVisibilityObserver";
import { Tooltip } from "../../deprecated/Tooltip";
// Add new component for suggestion rendering
const SuggestionItem = (props) => {
    const { suggestion, highlightedDisplay } = props;
    const labelRef = useRef(null);
    const shouldDisplayTooltip = useTooltipVisibilityObserver({
        elementRef: labelRef,
        dependencies: [suggestion.display],
    });
    const { display, profile, id, labelSuffix, role } = suggestion;
    return (React.createElement("div", { className: "flex items-center py-2 px-4" },
        React.createElement(Avatar, { dsVersion: "2.0", size: "xx-small", name: display, className: "mr-2 aspect-ratio-1", id: id.toString(), src: profile }),
        React.createElement(Tooltip, { visible: shouldDisplayTooltip, tooltip: suggestion.display, dsVersion: "2.0", overlayInnerStyle: { maxWidth: "200px" }, placement: "bottomLeft", align: { offset: [-16, 0] } },
            React.createElement("span", { ref: labelRef, className: "text-body truncate text-primary" }, highlightedDisplay)),
        labelSuffix && React.createElement("span", { className: "ml-2" }, labelSuffix),
        role && React.createElement("span", { className: "text-disabled ml-1" }, role)));
};
export const ChatBarV2 = forwardRef((_a, ref) => {
    var _b;
    var { mode = "view", attachments = [], onDeleteClick = noop, initialValue = "", isUploading = false, isVisible = true, actionItems = null, options = [], onSend = noop, onMentionActive = noop, onCancelClick = noop, onChange = noop, onClickMediaCard = noop, enableChatPanel = false, focus = false, replyContainer, lang, scrollTarget, suggestionsPortalHost, sendOnEnter = false, containerStyle = {}, metaData, chatPanelRef, plugins, testId, customChatContainer, id: propChatBarId, onDrop } = _a, rest = __rest(_a, ["mode", "attachments", "onDeleteClick", "initialValue", "isUploading", "isVisible", "actionItems", "options", "onSend", "onMentionActive", "onCancelClick", "onChange", "onClickMediaCard", "enableChatPanel", "focus", "replyContainer", "lang", "scrollTarget", "suggestionsPortalHost", "sendOnEnter", "containerStyle", "metaData", "chatPanelRef", "plugins", "testId", "customChatContainer", "id", "onDrop"]);
    const t = useTranslation(lang);
    const { placeholder = t("chatbar_placeholder") } = rest;
    const [value, setValue] = useState(initialValue);
    const [isComposing, setIsComposing] = useState(false);
    const [mentions, setMentions] = useState([]);
    const [send, disableSend] = useState(value || attachments.length ? false : true);
    const [hasAttachments, setHasAttachments] = useState(false);
    const chatBarId = useMemo(() => {
        const new_id = propChatBarId !== null && propChatBarId !== void 0 ? propChatBarId : _.uniqueId("toddle-chat-panel_");
        return new_id;
    }, [propChatBarId]);
    let inputRef = useRef(null);
    const mediaCardsContainerRef = useRef(null);
    const actionContainerRef = useRef(null);
    const chatPanelInputRef = useRef(null);
    const [sortedOptions, setSortedOptions] = useState(options);
    const [isFocused, setIsFocused] = useState(focus);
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
        const attachmentLength = Array.isArray(attachments) && attachments.length;
        if (attachmentLength) {
            setHasAttachments(true);
        }
        else {
            setHasAttachments(false);
        }
    }, [attachments]);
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
        var _a;
        if ((inputRef === null || inputRef === void 0 ? void 0 : inputRef.current) && attachments.length > 0) {
            (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        }
    }, [attachments]);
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
        isValidInputString(value) || attachments.length
            ? disableSend(false)
            : disableSend(true);
    }, [attachments]);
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
        return (React.createElement(SuggestionItem, { suggestion: suggestion, highlightedDisplay: highlightedDisplay }));
    };
    const handleRightClick = () => {
        if (!mediaCardsContainerRef.current)
            return;
        mediaCardsContainerRef.current.scrollRight();
    };
    const handleLeftClick = () => {
        if (!mediaCardsContainerRef.current)
            return;
        mediaCardsContainerRef.current.scrollLeft();
    };
    const handleEnterClick = useCallback((e) => {
        var _a, _b, _c, _d, _e;
        const isSafeToSubmit = ((_a = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _a === void 0 ? void 0 : _a.isSubmitSafe) instanceof Function &&
            ((_b = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _b === void 0 ? void 0 : _b.isSubmitSafe());
        const isInputFieldActive = ((_c = document.activeElement) === null || _c === void 0 ? void 0 : _c.id) === chatBarId;
        const isSubmitKeyCombo = sendOnEnter
            ? e.key === "Enter" && !e.shiftKey
            : e.key === "Enter" && e.shiftKey;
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
    const containerClass = cx("border border-secondary rounded-2 p-3 relative bg-surface-primary-enabled", {
        "border-active": isFocused,
    }, !isVisible && "hidden");
    const renderActionButtons = () => {
        if (useIconButton) {
            return (React.createElement(React.Fragment, null,
                React.createElement(IconButton, { icon: React.createElement(TickLargeOutlined, null), disabled: send || isUploading, size: "small", dsVersion: "2.0", type: "fill", variant: "progressive", onClick: onSendClick, testId: getTestId({ testId, appendText: "chatbar-save" }), "aria-label": "save now" }),
                React.createElement(IconButton, { icon: React.createElement(CloseOutlined, null), size: "small", variant: "neutral", type: "outlined", dsVersion: "2.0", onClick: onCancelClick, className: "ml-1", testId: getTestId({ testId, appendText: "chatbar-cancel" }), "aria-label": "cancel" })));
        }
        return (React.createElement(React.Fragment, null,
            React.createElement(Button, { disabled: send || isUploading, size: "small", variant: "progressive", type: "fill", dsVersion: "2.0", onClick: onSendClick, testId: getTestId({ testId, appendText: "chatbar-save" }), "aria-label": "save now" }, t("save")),
            React.createElement(Button, { size: "small", variant: "neutral", type: "outlined", dsVersion: "2.0", onClick: onCancelClick, testId: getTestId({ testId, appendText: "chatbar-cancel" }), "aria-label": "cancel" }, t("cancel"))));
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
    const handleFileDrop = (e) => {
        e.preventDefault();
        if (_.isFunction(onDrop)) {
            onDrop(e);
        }
    };
    return (React.createElement(WrapperElement, { "aria-label": "Chatbar Container", "data-ds-version": "2.0", className: containerClass, style: containerStyle, onDrop: handleFileDrop, onDragOver: (e) => {
            e.preventDefault(); // prevent browser default handling of the event
        } },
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
            }, className: "chatBarV2MentionsInput", style: STYLES, allowSpaceInQuery: true, placeholder: placeholder, suggestionsPortalHost: suggestionsPortalHost, scrollTarget: scrollTarget, allowSuggestionsAboveCursor: true, openSuggestionsAboveCursor: true, onFocus: (e) => {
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
        hasAttachments && (React.createElement(MediaCardContainerV2, { inputRef: inputRef, id: id, attachments: attachments, ref: mediaCardsContainerRef, onDeleteClick: onDeleteClick, onClickMediaCard: onClickMediaCard, testId: getTestId({ testId, appendText: "chatbar" }), handleLeftClick: handleLeftClick, handleRightClick: handleRightClick })),
        React.createElement("div", { className: "flex items-center gap-2 mt-3 bg-surface-primary-enabled rounded-b-[7px]", "aria-label": "composer actions", role: "toolbar", "aria-orientation": "horizontal", ref: actionContainerRef },
            mode === "edit" ? (React.createElement(React.Fragment, null,
                renderActionButtons(),
                React.createElement("span", { className: "h-6 border-r-1 border-secondary" }))) : (React.createElement(IconButton, { icon: React.createElement(SendFilled, null), disabled: send || isUploading, size: "small", variant: "progressive", type: "fill", dsVersion: "2.0", "aria-label": "send now", onClick: onSendClick, testId: getTestId({ testId, appendText: "chatbar-send" }) })),
            enableChatPanel && ((_b = plugins === null || plugins === void 0 ? void 0 : plugins.ai) === null || _b === void 0 ? void 0 : _b.isEnabled) && (React.createElement(React.Fragment, null,
                React.createElement(IconButton, { ref: toddleAIButtonRef, size: "small", type: "fill", variant: "neutral", "aria-label": "A I actions", dsVersion: "2.0", className: "bg-surface-semantic-info rounded-1 shrink-0", icon: React.createElement(AiOutlined, { style: { color: "var(--icon-semantic-info)" } }), onClick: (e) => {
                        var _a;
                        (_a = chatPanelRef === null || chatPanelRef === void 0 ? void 0 : chatPanelRef.current) === null || _a === void 0 ? void 0 : _a.openPromptBox();
                    }, testId: getTestId({ testId, appendText: "chatbar-toddleAI" }) }),
                mode === "edit" && (React.createElement("span", { className: "h-6 border-r-1 border-secondary" })))),
            actionItems)));
});
ChatBarV2.displayName = "ChatBar";
//# sourceMappingURL=ChatBar.js.map