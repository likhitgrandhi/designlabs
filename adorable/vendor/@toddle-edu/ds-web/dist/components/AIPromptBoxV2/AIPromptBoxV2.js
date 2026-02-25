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
//to do: improve general naming of variables and functions
import React, { forwardRef, useEffect, useState, useRef, Fragment, } from "react";
import ReactMarkdown from "react-markdown";
import cx from "classnames";
import { Button } from "../../deprecated/Button";
import { IconButton } from "../../deprecated/Button";
import { Menu } from "./Menu";
import { SearchInput } from "../../deprecated/SearchInput";
import { ChevronLeftOutlined, CloseOutlined, StarsTwoFilled, } from "@toddle-edu/ds-icons";
import { useTranslation } from "../../Utils/DSContext";
import { detectMarkdown } from "../../Utils/commonHelpers";
import { Dialog } from "../../deprecated/Dialog";
import { getTestId } from "../../Utils/commonHelpers";
import { createPortal } from "react-dom";
import { isRTLtext } from "./helper";
import { DotLoader } from "./DotLoader";
export const AIPromptBoxV2 = forwardRef((props, forwardedRef) => {
    const t = useTranslation(props.lang);
    const { isStreaming = false, response = "", placeholder = t("messaging_helper_text"), preText = "", menuOptions, aiVoiceComponent, responseStyle, onOptionClick, onClickOutside, onChange, onSubmit, onStop, showModerationAlert = false, moderationAlertText = t("moderation_alert"), showFeedbackStrip = false, feedbackStrip, streamingActionText = t("streaming_text"), stopStreamingButtonText = t("stop") + " (Esc)", menuPlacement = "bottom", onSuffixClick, menuStyle, onDiscard, isEditorEmpty, testId, hasOverlayForDiscard, anchorElem, setAIInputValue, OverrideIconComponent = null, } = props;
    const [inputValue, setInputValue] = useState("");
    const [isMenuOpen, setIsMenuOpen] = useState(true);
    const [dropdownMenuOptions, setDropdownMenuOptions] = useState(menuOptions);
    const [isModerationAlertShown, setIsModerationAlertShown] = useState(showModerationAlert);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const itemRef = useRef(null);
    const [stopStreamingModal, setStopStreamingModal] = useState(false);
    const stopStreamingModalRef = useRef(false);
    stopStreamingModalRef.current = stopStreamingModal;
    const responseRef = useRef("");
    responseRef.current = response;
    const streamingRef = useRef(false);
    streamingRef.current = isStreaming;
    const inputValueRef = useRef(inputValue);
    inputValueRef.current = inputValue;
    //used to check the usage of mouse in traversing dropdown menu items
    const [mouseUsage, setMouseUsage] = useState(false);
    const [parentKey, setParentKey] = useState(null);
    const [showSubMenu, setShowSubMenu] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const searchInputRef = useRef(null);
    const [subMenuTitle, setSubMenuTitle] = useState("");
    const [currentSubmenuParent, setCurrentSubmenuParent] = useState(null);
    // const [usedInChatbar, setUsedInChatbar] = useState(false);
    const usedInChatbarRef = useRef(false);
    const didStreamRef = useRef(false);
    const isMobileOrTablet = typeof navigator !== "undefined" &&
        (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
            (navigator.maxTouchPoints > 0 &&
                /Macintosh/i.test(navigator.userAgent)));
    const isDefaultDiscardModal = onClickOutside ? false : true;
    useEffect(() => {
        if (setAIInputValue) {
            setAIInputValue(inputValue);
        }
    }, [inputValue]);
    useEffect(() => {
        if (isStreaming) {
            didStreamRef.current = true;
        }
    }, [isStreaming]);
    /**
     * subscribe to pasting events and only paste plain text
     */
    const setCursorToEnd = (element) => {
        // for FF Chrome Opera Safari and IE 9+
        if (document.createRange) {
            const range = document.createRange();
            range.selectNodeContents(element);
            range.collapse(false);
            const selection = window.getSelection();
            if (selection) {
                selection.removeAllRanges();
                selection.addRange(range);
            }
        }
    };
    function pasteToContentEditable(e) {
        e.preventDefault();
        /**
         * ! execCommand is deprecated and should be replaced with
         * ! navigator.clipboard.readText() when it is supported in all browsers
         */
        const text = e.clipboardData.getData("text/plain");
        document.execCommand("insertHTML", false, text);
        setInputValue(text);
        setCursorToEnd(e.target);
    }
    useEffect(() => {
        window.document.addEventListener("paste", pasteToContentEditable);
        return () => {
            window.document.removeEventListener("paste", pasteToContentEditable);
        };
    }, []);
    useEffect(() => {
        var _a;
        const chatpanel = document.getElementById("chatpanel-overlay");
        const aipromptbox = document.getElementById("ai-prompt-box");
        usedInChatbarRef.current = (_a = chatpanel === null || chatpanel === void 0 ? void 0 : chatpanel.contains(aipromptbox)) !== null && _a !== void 0 ? _a : false;
    }, []);
    useEffect(() => {
        setIsMenuOpen(menuOptions.length > 0);
        setDropdownMenuOptions(() => {
            let filteredOptions = menuOptions.filter((option) => 
            // filter out the divider if the input value is not empty
            (!inputValue && (option === null || option === void 0 ? void 0 : option.isDivider)) ||
                (option.label &&
                    option.label.toLowerCase().includes(inputValue.toLowerCase())) ||
                option.isSticky);
            if (filteredOptions.length && usedInChatbarRef.current) {
                if (isEditorEmpty) {
                    const newOption = {
                        key: inputValue,
                        label: `Draft a response that says <b>"${inputValue}"</b>`,
                        icon: React.createElement(StarsTwoFilled, null),
                        type: "draft",
                    };
                    filteredOptions.unshift(newOption);
                }
                else {
                    const newOption = {
                        key: "change_this",
                        label: inputValue,
                        icon: React.createElement(StarsTwoFilled, null),
                    };
                    filteredOptions.unshift(newOption);
                }
            }
            if (filteredOptions.length === 0) {
                setFocusedIndex(-1);
            }
            else {
                //handling case when component has mounted but isn't focused
                if (document.activeElement !==
                    document.getElementById("ai-prompt-box") &&
                    document.activeElement !==
                        document.getElementById("ai-prompt-input-v2"))
                    setFocusedIndex(-1);
                else
                    setFocusedIndex(filteredOptions.findIndex((option) => !option.disabled && !option.isDivider));
            }
            if (showSubMenu)
                return dropdownMenuOptions;
            return inputValue.length === 0 ? menuOptions : filteredOptions;
        });
    }, [inputValue, menuOptions]);
    useEffect(() => {
        setIsModerationAlertShown(showModerationAlert);
    }, [showModerationAlert]);
    useEffect(() => {
        const checkClickOutside = (e) => {
            const aiPromptBox = document.getElementById("ai-prompt-box");
            const aiTextInput = document.getElementById("ai-prompt-input-v2");
            if (!isDefaultDiscardModal) {
                if (aiPromptBox && !aiPromptBox.contains(e.target)) {
                    onClickOutside && onClickOutside(e);
                    if (document.activeElement !== aiPromptBox &&
                        document.activeElement !== aiTextInput)
                        setFocusedIndex(-1);
                }
                return;
            }
            const activeElementsDuringPrompt = document.querySelectorAll("[class*='ConfigureAIVoice'], .activeDuringPrompt");
            const isClickedInsideActive = Array.from(activeElementsDuringPrompt).some((element) => {
                return element.contains(e.target);
            });
            const isDiscardModalClicked = stopStreamingModalRef.current &&
                (e.target.tagName === "BUTTON" || e.target.closest("button"));
            // Check if clicked on ant-dropdown when aiVoiceComponent is true
            const isAntDropdownClicked = aiVoiceComponent &&
                (e.target.closest(".ant-dropdown") ||
                    e.target.classList.contains("ant-dropdown"));
            const isClickedOutsidePromptArea = aiPromptBox &&
                !aiPromptBox.contains(e.target) &&
                !isDiscardModalClicked &&
                !isClickedInsideActive &&
                !isAntDropdownClicked;
            if (isClickedOutsidePromptArea) {
                const length = inputValueRef === null || inputValueRef === void 0 ? void 0 : inputValueRef.current.length;
                const shouldDiscard = usedInChatbarRef.current &&
                    !responseRef.current &&
                    !streamingRef.current &&
                    !inputValueRef.current;
                // streamed into editor directly
                if (!usedInChatbarRef.current &&
                    didStreamRef.current &&
                    !responseRef.current) {
                    return;
                }
                if (shouldDiscard) {
                    onDiscard && onDiscard();
                    return;
                }
                if (!didStreamRef.current && !length) {
                    return;
                }
                e.preventDefault();
                e.stopPropagation();
                setStopStreamingModal(true);
            }
        };
        document.addEventListener("click", checkClickOutside, isDefaultDiscardModal);
        return () => document.removeEventListener("click", checkClickOutside, isDefaultDiscardModal);
    }, [onClickOutside, onDiscard, isDefaultDiscardModal, aiVoiceComponent]);
    /*Used to scroll the drop down menu to
    the correct position when traversing items using keyboard only
    */
    useEffect(() => {
        /*mouseUsage condition is used as to only scroll to
        the correct position when traversal has been
        done through keyboard not mouse */
        if (!itemRef.current || mouseUsage)
            return;
        itemRef.current.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        });
    }, [focusedIndex, dropdownMenuOptions]);
    useEffect(() => {
        const handleEscKeyPress = (e) => {
            var _a;
            if (e.key === "Escape" || e.key === "Esc") {
                e.preventDefault();
                if (!isDefaultDiscardModal) {
                    onStop();
                }
                else if (streamingRef.current) {
                    onStop();
                }
                else {
                    if (responseRef.current || inputValueRef.current)
                        setStopStreamingModal(true);
                    else
                        onDiscard && onDiscard();
                }
            }
            else if (e.key === "Backspace") {
                if ((responseRef.current || streamingRef.current) &&
                    !inputValueRef.current) {
                    setStopStreamingModal(true);
                    e.stopPropagation();
                    return;
                }
                if ((_a = searchInputRef.current) === null || _a === void 0 ? void 0 : _a.value) {
                    e.stopPropagation();
                }
            }
        };
        window.addEventListener("keydown", handleEscKeyPress, true);
        return () => {
            window.removeEventListener("keydown", handleEscKeyPress, true);
        };
    }, []);
    const updateValueAndOptions = (value) => {
        if (onChange) {
            onChange(value);
        }
        setInputValue(value);
    };
    const inputElement = document.querySelector("#ai-prompt-input-v2");
    const subMenuOptionHandler = (isSubMenuVisible) => {
        if (isSubMenuVisible) {
            setShowSubMenu(false);
            setSearchValue("");
            setParentKey(null);
            setDropdownMenuOptions(menuOptions);
        }
    };
    useEffect(() => {
        if (!showSubMenu) {
            setParentKey(null);
        }
    }, [showSubMenu]);
    const handleRecentOptionClick = (option) => {
        if (inputElement) {
            inputElement.textContent = option.label;
            inputElement.focus();
            setCursorToEnd(inputElement);
        }
        setInputValue(option.label + " ");
    };
    const handleSubMenuOption = (option) => {
        var _a;
        setShowSubMenu(true);
        setSubMenuTitle(option.label);
        setParentKey(option.key);
        setDropdownMenuOptions(option.options);
        (_a = document.getElementById("ai-prompt-box-menu")) === null || _a === void 0 ? void 0 : _a.scrollTo(0, 0);
        setFocusedIndex(dropdownMenuOptions.findIndex((opt) => !opt.disabled && !opt.isDivider));
    };
    const handleFinalOptionClick = (option) => {
        setInputValue("");
        let optionActionData = Object.assign({ key: option.key, label: option.label, parentKey: parentKey }, (option.type ? { type: option.type } : {}));
        onOptionClick(optionActionData);
    };
    function areOptionsEqual(option1, option2) {
        const isEqual = option1.key === option2.key &&
            option1.default === option2.default &&
            option1.options === option2.options &&
            option1.label === option2.label;
        return isEqual;
    }
    function handleOptionClick(e) {
        var _a, _b;
        if (e.type === "recent") {
            handleRecentOptionClick(e);
            if (currentSubmenuParent !== null &&
                ((_a = currentSubmenuParent.default) === null || _a === void 0 ? void 0 : _a.length)) {
                menuOptions.forEach((option) => {
                    if (areOptionsEqual(option, currentSubmenuParent)) {
                        option.default = e.label;
                    }
                });
            }
            setCurrentSubmenuParent(null);
        }
        else if (e.options && e.options.length > 0) {
            handleSubMenuOption(e);
            setCurrentSubmenuParent(e);
        }
        else {
            handleFinalOptionClick(e);
            if (currentSubmenuParent !== null &&
                ((_b = currentSubmenuParent.default) === null || _b === void 0 ? void 0 : _b.length)) {
                menuOptions.forEach((option) => {
                    if (areOptionsEqual(option, currentSubmenuParent)) {
                        option.default = e.label;
                    }
                });
            }
            setCurrentSubmenuParent(null);
        }
        subMenuOptionHandler(showSubMenu);
    }
    const handleInputSubmit = (e) => {
        e.preventDefault();
        setInputValue("");
        if (inputElement) {
            inputElement.textContent = "";
        }
        if (focusedIndex >= 0 && dropdownMenuOptions.length > 0) {
            const option = dropdownMenuOptions[focusedIndex];
            handleOptionClick(option);
        }
        else
            inputValue.length > 0 && onSubmit(inputValue);
    };
    //handles setting of the focus index on up/down arrow key press
    const handleKeyDown = (e) => {
        var _a, _b, _c, _d;
        let nextIndexCount = 0;
        // Check if there are any selectable options
        const hasSelectableOptions = dropdownMenuOptions.some((option) => !option.isDivider && !option.disabled);
        if (!hasSelectableOptions) {
            return;
        }
        if (e.key === "ArrowDown") {
            nextIndexCount = (focusedIndex + 1) % dropdownMenuOptions.length;
            if (((_a = dropdownMenuOptions[nextIndexCount]) === null || _a === void 0 ? void 0 : _a.isDivider) ||
                ((_b = dropdownMenuOptions[nextIndexCount]) === null || _b === void 0 ? void 0 : _b.disabled)) {
                nextIndexCount = dropdownMenuOptions.findIndex((option, index) => index > nextIndexCount && !option.isDivider && !option.disabled);
            }
            setFocusedIndex(nextIndexCount);
            setMouseUsage(false);
        }
        if (e.key === "ArrowUp") {
            nextIndexCount =
                focusedIndex - 1 < 0
                    ? dropdownMenuOptions.length - 1
                    : focusedIndex - 1;
            while (((_c = dropdownMenuOptions[nextIndexCount]) === null || _c === void 0 ? void 0 : _c.isDivider) ||
                ((_d = dropdownMenuOptions[nextIndexCount]) === null || _d === void 0 ? void 0 : _d.disabled)) {
                nextIndexCount =
                    nextIndexCount - 1 < 0
                        ? dropdownMenuOptions.length - 1
                        : nextIndexCount - 1;
            }
            setFocusedIndex(nextIndexCount);
            setMouseUsage(false);
        }
    };
    const onFocusHandle = (e) => {
        // below code will move the cursor to the end of the content
        const range = document.createRange();
        range.selectNodeContents(e.target);
        range.collapse(false);
        const sel = window.getSelection();
        if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
        }
    };
    const prompInputClasses = cx("border-none break-words flex flex-col-reverse", "outline-none overflow-auto pr-2 text-body-2 w-full whitespace-pre-wrap cursor-text");
    const aiPromptBoxClasses = cx("rounded-2 bg-white w-full focus-visible:outline-none");
    const showDiscardConfirmationModal = () => {
        const awaitingStreamOrStreamed = didStreamRef.current || responseRef.current || streamingRef.current;
        return (React.createElement(Fragment, null,
            React.createElement(Dialog, { variant: "delete-dialog", isClosable: true, title: awaitingStreamOrStreamed
                    ? "Discard Toddle AI’s response"
                    : "Discard Prompt", shouldCloseOnEsc: false, message: awaitingStreamOrStreamed
                    ? "Are you sure you want to discard the response generated by Toddle AI?"
                    : "Are you sure you want to discard your prompt? ", onClose: () => setStopStreamingModal(false), buttonOneText: awaitingStreamOrStreamed ? "Cancel" : "Continue writing", buttonTwoText: awaitingStreamOrStreamed ? "Discard" : "Discard and exit", onButtonOneClick: () => {
                    if (didStreamRef.current && inputElement) {
                        inputElement.focus();
                    }
                    setStopStreamingModal(false);
                }, onButtonTwoClick: () => {
                    onDiscard && onDiscard();
                    setStopStreamingModal(false);
                } })));
    };
    const handleClickOnOverlay = (e) => {
        const shouldDiscard = !responseRef.current && !streamingRef.current && !inputValueRef.current;
        if (shouldDiscard) {
            onDiscard && onDiscard();
            return;
        }
        setStopStreamingModal(true);
        e.stopPropagation();
    };
    function DiscardConfirmationBackgroundOverlay() {
        if (!anchorElem) {
            return;
        }
        const parentHeight = anchorElem.parentElement.scrollHeight;
        return createPortal(React.createElement("div", { style: {
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: parentHeight,
                display: "block",
            }, onClick: handleClickOnOverlay }), anchorElem);
    }
    // split the text content(if it's a string) by new line because that's how we are receiving it from the module where it is being used
    const splitTextContent = response.split("\n");
    function getAlignment(htmlString) {
        const alignment = isRTLtext(htmlString) ? "right" : "left";
        return alignment;
    }
    return (React.createElement("div", { id: "ai-prompt-box", className: aiPromptBoxClasses, style: {
            boxShadow: "0px 5px 10px 0px #002E3926",
            overflow: "hidden",
        }, onFocus: () => {
            if (dropdownMenuOptions.length >= 0) {
                if (focusedIndex === -1) {
                    const firstNonDisabledNonDividerOptionIndex = dropdownMenuOptions.findIndex((option) => !option.disabled && !option.isDivider);
                    setFocusedIndex(firstNonDisabledNonDividerOptionIndex);
                }
            }
        }, onClick: (event) => {
            event.stopPropagation();
        }, onKeyDown: (e) => {
            var _a;
            if (e.key === "Enter" && !e.shiftKey) {
                e.stopPropagation();
                e.preventDefault();
                handleInputSubmit(e);
                (_a = document.getElementById("ai-prompt-box-menu")) === null || _a === void 0 ? void 0 : _a.scrollTo(0, 0);
                setFocusedIndex(dropdownMenuOptions.findIndex((option) => !option.disabled && !option.isDivider));
            }
            else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                if (dropdownMenuOptions.length > 0) {
                    e.preventDefault();
                    handleKeyDown(e);
                }
            }
        }, tabIndex: 0 },
        hasOverlayForDiscard && DiscardConfirmationBackgroundOverlay(),
        React.createElement("div", { className: cx("flex", {
                "flex-col-reverse": menuPlacement === "top" && !showSubMenu,
                "flex-col": menuPlacement === "bottom" || showSubMenu,
            }) },
            stopStreamingModal && showDiscardConfirmationModal(),
            React.createElement("div", { className: cx({
                    "pb-2": menuPlacement === "top" && !showFeedbackStrip && response,
                }) },
                response && !showSubMenu && (React.createElement("div", { dir: "auto", className: cx("ai-prompt-box-text max-h-[90px] text-body-2 overflow-auto flex flex-col-reverse line-height-20 "), style: responseStyle },
                    React.createElement("div", { className: cx("px-3", {
                            "py-2.5": dropdownMenuOptions.length !== 0 &&
                                menuPlacement === "bottom" &&
                                !showFeedbackStrip,
                            "pt-2.5": (menuPlacement === "top" &&
                                dropdownMenuOptions.length !== 0) ||
                                (menuPlacement === "bottom" && showFeedbackStrip) ||
                                isStreaming,
                        }) }, React.isValidElement(response) ? (response) : (React.createElement(React.Fragment, null, splitTextContent.map((content, index) => {
                        if (detectMarkdown(response)) {
                            return (React.createElement(ReactMarkdown, { key: index, components: {
                                    p(props) {
                                        const { node } = props, rest = __rest(props, ["node"]);
                                        return (React.createElement("p", Object.assign({}, rest, { style: {
                                                textAlign: getAlignment(content),
                                            }, dir: "auto" })));
                                    },
                                    li(props) {
                                        const { node } = props, rest = __rest(props, ["node"]);
                                        return (React.createElement("li", Object.assign({ style: {
                                                marginBottom: "8px",
                                                textAlign: getAlignment(content),
                                            }, dir: "auto" }, rest)));
                                    },
                                } }, content));
                        }
                        else {
                            return (React.createElement("p", { key: index, style: {
                                    textAlign: getAlignment(content),
                                }, dir: "auto" }, content));
                        }
                    })))))),
                !isStreaming &&
                    showFeedbackStrip &&
                    !showModerationAlert &&
                    !showSubMenu &&
                    feedbackStrip),
            React.createElement("div", { className: cx("px-3", showSubMenu
                    ? ""
                    : dropdownMenuOptions.length === 0 ||
                        (menuPlacement === "top" && !showFeedbackStrip && !response)
                        ? "py-2.5"
                        : "pt-2.5", {
                    "pb-1": menuPlacement === "top" &&
                        !showSubMenu &&
                        showFeedbackStrip &&
                        !response,
                }), style: menuPlacement === "top"
                    ? {
                        boxShadow: "0px 7px 14px 0px rgba(0, 46, 57, 0.15)",
                    }
                    : {} }, showSubMenu ? (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "text-textSubtle text-body-2 flex gap-2 py-3.5 items-center" },
                    React.createElement(IconButton, { variant: "plain", size: "small", isCompact: true, icon: React.createElement(ChevronLeftOutlined, null), onClick: () => {
                            subMenuOptionHandler(true);
                            setFocusedIndex(dropdownMenuOptions.findIndex((option) => !option.disabled && !option.isDivider));
                        }, testId: getTestId({ testId, appendText: "back" }) }),
                    subMenuTitle),
                React.createElement("div", { className: "rounded-2 pb-1" },
                    React.createElement(SearchInput, { ref: searchInputRef, autoFocus: true, dsVersion: "2.0", value: searchValue, onChange: (e) => {
                            setSearchValue(e);
                            setDropdownMenuOptions(dropdownMenuOptions.filter((option) => {
                                var _a;
                                return (_a = option.label) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(e.toLowerCase().trim());
                            }));
                            setFocusedIndex(dropdownMenuOptions.findIndex((option) => !option.disabled && !option.isDivider));
                        }, disableDebounceOnSearch: true, placeholder: "Search...", testId: testId })))) : (React.createElement(React.Fragment, null, isStreaming && !showModerationAlert ? (React.createElement("div", { className: "flex justify-between" },
                React.createElement("div", { className: "flex items-center" },
                    React.createElement(DotLoader, null),
                    React.createElement("span", { className: "text-body-2" }, streamingActionText)),
                React.createElement(Button, { size: "small", variant: "outlined-subtle", onClick: () => onStop(), testId: getTestId({
                        testId,
                        appendText: "stop-streaming",
                    }) }, stopStreamingButtonText))) : (React.createElement("div", { className: "flex items-center" },
                OverrideIconComponent || (React.createElement("div", { className: "h-7 w-7 p-1 rounded-1 mr-2 shrink-0" },
                    React.createElement(StarsTwoFilled, { className: "!text-decorative-foreground-subtle-violet" }))),
                showModerationAlert && isModerationAlertShown ? (React.createElement("div", { className: "p-1 bg-pink950 border border-borderCritical rounded-1 flex gap-2 " },
                    React.createElement("div", { className: "text-body-2 text-textCritical p-1" }, moderationAlertText),
                    React.createElement(IconButton, { variant: "plain", size: "xx-small", icon: React.createElement(CloseOutlined, null), className: "m-0.5", testId: getTestId({
                            testId,
                            appendText: "close-moderation-alert",
                        }), onClick: () => setIsModerationAlertShown(false) }))) : (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: cx("flex w-full max-h-[90px] overflow-auto py-1.5", {
                            "items-center": inputValue.length === 0,
                        }) },
                        React.createElement("div", { id: "ai-prompt-input-v2", ref: forwardedRef, placeholder: placeholder, onInput: (e) => {
                                if (e.target.innerHTML.trim() === "<br>") {
                                    e.target.innerHTML = "";
                                }
                                updateValueAndOptions(e.target.innerText);
                            }, onFocus: onFocusHandle, className: prompInputClasses, contentEditable: true, "data-ph": placeholder, "data-test-id": getTestId({
                                testId: testId,
                                appendText: "ai-prompt-input",
                            }), style: {
                                textAlign: getAlignment(inputValue),
                            } })),
                    aiVoiceComponent && (React.createElement("div", { className: "mr-1" }, aiVoiceComponent))))))))),
            React.createElement(Menu, { isMenuOpen: isMenuOpen, menuOptions: dropdownMenuOptions, onOptionClick: (e) => handleOptionClick(e), focusedIndex: isMobileOrTablet ? -1 : focusedIndex, ref: itemRef, setFocusedIndex: setFocusedIndex, setMouseUsage: setMouseUsage, position: menuPlacement, isTextContentEmpty: typeof response === "string"
                    ? response.length === 0
                    : React.isValidElement(response)
                        ? response.props.children.length === 0
                        : false, isSubMenu: showSubMenu, parentKey: parentKey, onSuffixClick: onSuffixClick, menuStyle: menuStyle, testId: testId, showSelection: showSubMenu, selectedOption: currentSubmenuParent }))));
});
AIPromptBoxV2.displayName = "AIPromptBox";
//# sourceMappingURL=AIPromptBoxV2.js.map