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
import React, { forwardRef, useEffect, useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import cx from "classnames";
import { Button } from "../Button/Button";
import { IconButton } from "../Button/IconButton";
import { Menu } from "./Menu";
import { CloseOutlined, SendFilled, Shifu3D } from "@toddle-edu/ds-icons";
import { useTranslation } from "../../Utils/DSContext";
import { detectMarkdown } from "../../Utils/commonHelpers";
import { getTestId } from "../../Utils/commonHelpers";
export const AIPromptBox = forwardRef((props, forwardedRef) => {
    const t = useTranslation(props.lang);
    const { isStreaming = false, textContent = "", placeholder = t("helper_text"), preText = "", menuOptions, aiVoiceComponent, textStyles, onOptionClick, onClickOutside, onChange, onSubmit, onStop, showModerationAlert = false, moderationAlertText = t("moderation_alert"), showFeedbackStrip = false, feedbackStrip, writing = t("streaming_text"), stop = t("stop") + " (Esc)", testId, } = props;
    const [inputValue, setInputValue] = useState("");
    const [isMenuOpen, setIsMenuOpen] = useState(true);
    const [dropdownMenuOptions, setDropdownMenuOptions] = useState(menuOptions);
    const [isModerationAlertShown, setIsModerationAlertShown] = useState(showModerationAlert);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const itemRef = useRef(null);
    //used to check the usage of mouse in traversing dropdown menu items
    const [mouseUsage, setMouseUsage] = useState(false);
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
        setIsMenuOpen(menuOptions.length > 0);
        setDropdownMenuOptions(() => {
            const filteredOptions = menuOptions.filter((option) => 
            // filter out the divider if the input value is not empty
            (!inputValue && (option === null || option === void 0 ? void 0 : option.isDivider)) ||
                (option.label &&
                    option.label.toLowerCase().includes(inputValue.toLowerCase())));
            if (filteredOptions.length === 0) {
                setFocusedIndex(-1);
            }
            else {
                //handling case when component has mounted but isn't focused
                if (document.activeElement !==
                    document.getElementById("ai-prompt-box") &&
                    document.activeElement !==
                        document.getElementById("ai-prompt-input"))
                    setFocusedIndex(-1);
                else
                    setFocusedIndex(0);
            }
            return inputValue.length === 0 ? menuOptions : filteredOptions;
        });
    }, [inputValue, menuOptions]);
    useEffect(() => {
        setIsModerationAlertShown(showModerationAlert);
    }, [showModerationAlert]);
    useEffect(() => {
        document.addEventListener("click", checkClickOutside);
        return () => document.removeEventListener("click", checkClickOutside);
    }, []);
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
    }, [focusedIndex]);
    const checkClickOutside = (e) => {
        const aiPromptBox = document.getElementById("ai-prompt-box");
        const aiTextInput = document.getElementById("ai-prompt-input");
        if (aiPromptBox && !aiPromptBox.contains(e.target)) {
            onClickOutside && onClickOutside(true);
            if (document.activeElement !== aiPromptBox &&
                document.activeElement !== aiTextInput)
                setFocusedIndex(-1);
        }
    };
    const handleEscKeyPress = (e) => {
        if (props.isStreaming && (e.key == "Escape" || e.key == "Esc")) {
            onStop();
        }
    };
    useEffect(() => {
        if (props.isStreaming)
            window.addEventListener("keydown", handleEscKeyPress, true);
        else
            window.removeEventListener("keydown", handleEscKeyPress);
    }, [props.isStreaming]);
    const updateValueAndOptions = (value) => {
        if (onChange) {
            onChange(value);
        }
        setInputValue(value);
    };
    const handleInputSubmit = (e, iconButtonSubmit = false) => {
        e.preventDefault();
        setInputValue("");
        const inputElement = document.querySelector("#ai-prompt-input");
        if (inputElement) {
            inputElement.textContent = "";
        }
        if (focusedIndex >= 0 &&
            dropdownMenuOptions.length > 0 &&
            !iconButtonSubmit)
            onOptionClick(dropdownMenuOptions[focusedIndex]);
        else
            inputValue.length > 0 && onSubmit(inputValue);
    };
    //handles setting of the focus index on up/down arrow key press
    const handleKeyDown = (e) => {
        var _a, _b;
        let nextIndexCount = 0;
        if (e.key === "ArrowDown") {
            nextIndexCount = (focusedIndex + 1) % dropdownMenuOptions.length;
            if ((_a = dropdownMenuOptions[nextIndexCount]) === null || _a === void 0 ? void 0 : _a.isDivider) {
                nextIndexCount = (nextIndexCount + 1) % dropdownMenuOptions.length;
            }
            setFocusedIndex(nextIndexCount);
            setMouseUsage(false);
        }
        if (e.key === "ArrowUp") {
            nextIndexCount =
                (focusedIndex + dropdownMenuOptions.length - 1) %
                    dropdownMenuOptions.length;
            if ((_b = dropdownMenuOptions[nextIndexCount]) === null || _b === void 0 ? void 0 : _b.isDivider) {
                nextIndexCount =
                    (nextIndexCount + dropdownMenuOptions.length - 1) %
                        dropdownMenuOptions.length;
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
    const prompInputClasses = cx("ai-prompt-input", "border-none break-words", "flex flex-col-reverse", "outline-none overflow-auto", "pr-2", "text-body-1", "w-full whitespace-pre-wrap");
    // split the text content(if it's a string) by new line because that's how we are receiving it from the module where it is being used
    const splitTextContent = textContent.split("\n");
    return (React.createElement("div", { id: "ai-prompt-box", className: "relative rounded-2 bg-white w-full border border-borderSubtle focus-visible:outline-none", style: {
            boxShadow: "0px 5px 10px 0px #002E3926",
            overflow: "hidden",
        }, onFocus: () => {
            if (dropdownMenuOptions.length >= 0) {
                if (focusedIndex === -1)
                    setFocusedIndex(0);
            }
        }, onClick: (event) => {
            event.stopPropagation();
        }, onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                handleInputSubmit(e);
                setFocusedIndex(0);
            }
            else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                if (dropdownMenuOptions.length > 0) {
                    e.preventDefault();
                    handleKeyDown(e);
                }
            }
        }, tabIndex: 0 },
        React.createElement("div", { className: textContent ? "p-3" : "p-2" },
            textContent && (React.createElement("div", { dir: "auto", className: cx("ai-prompt-box-text max-h-40 text-body-1 overflow-auto flex flex-col-reverse", {
                    "mb-3": !React.isValidElement(textContent),
                }), style: textStyles },
                React.createElement("div", null, React.isValidElement(textContent) ? (textContent) : (React.createElement(React.Fragment, null, splitTextContent.map((content, index) => {
                    if (detectMarkdown(textContent))
                        return (React.createElement(ReactMarkdown, { key: index, components: {
                                li(props) {
                                    const { node } = props, rest = __rest(props, ["node"]);
                                    return (React.createElement("li", Object.assign({ style: { marginBottom: "8px" } }, rest)));
                                },
                            } }, content));
                    return React.createElement("p", { key: index }, content);
                })))))),
            isStreaming && !showModerationAlert ? (React.createElement("div", { className: "flex justify-between" },
                React.createElement("div", { className: "flex items-center" },
                    React.createElement("span", { className: "animated-dot-loading ml-3 mr-4" }),
                    React.createElement("span", { className: "text-body-2" }, writing)),
                React.createElement(Button, { size: "small", variant: "outlined-subtle", onClick: onStop, testId: getTestId({ testId, appendText: "stop-streaming" }) }, stop))) : (React.createElement("div", { className: "flex" },
                React.createElement(Shifu3D, { width: 32, height: 32, className: "ai-assistant-avatar rounded-1 shrink-0 bg-blue900 mr-2" }),
                showModerationAlert && isModerationAlertShown ? (React.createElement("div", { className: "p-1 bg-pink950 border border-borderCritical rounded-1 flex gap-2 " },
                    React.createElement("div", { className: "text-body-2 text-textCritical p-1" }, moderationAlertText),
                    React.createElement(IconButton, { variant: "plain", size: "xx-small", icon: React.createElement(CloseOutlined, null), className: "m-0.5", onClick: () => setIsModerationAlertShown(false), testId: getTestId({
                            testId,
                            appendText: "close-moderation-alert",
                        }) }))) : (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "flex w-full max-h-[90px] overflow-auto py-1.5" },
                        React.createElement("div", { id: "ai-prompt-input", ref: forwardedRef, placeholder: placeholder, onInput: (e) => {
                                if (e.target.innerHTML.trim() === "<br>") {
                                    e.target.innerHTML = "";
                                }
                                updateValueAndOptions(e.target.innerText);
                            }, onFocus: onFocusHandle, className: prompInputClasses, contentEditable: true, "data-ph": placeholder, "data-test-id": getTestId({
                                testId: testId,
                                appendText: "ai-prompt-input",
                            }) })),
                    aiVoiceComponent && (React.createElement("div", { className: "mr-1" }, aiVoiceComponent)),
                    React.createElement(IconButton, { size: "small", variant: "progressive", disabled: !inputValue, icon: React.createElement(SendFilled, null), onClick: (e) => handleInputSubmit(e, true), testId: getTestId({
                            testId,
                            appendText: "send-query",
                        }) })))))),
        !isStreaming &&
            showFeedbackStrip &&
            !showModerationAlert &&
            feedbackStrip,
        React.createElement(Menu, { isMenuOpen: isMenuOpen, menuOptions: dropdownMenuOptions, onOptionClick: (e) => {
                setInputValue("");
                onOptionClick(e);
                // if (dropdownMenuOptions.length >= 0) setFocusedIndex(0);
                // else setFocusedIndex(-1);
            }, focusedIndex: focusedIndex, ref: itemRef, setFocusedIndex: setFocusedIndex, setMouseUsage: setMouseUsage, testId: testId })));
});
AIPromptBox.displayName = "AIPromptBox";
//# sourceMappingURL=AIPromptBox.js.map