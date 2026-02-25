import React, { useState, useMemo, useEffect, useRef, useCallback, } from "react";
import cx from "classnames";
import { SearchOutlined } from "@toddle-edu/ds-icons";
import { NoSearchResultsIllustration } from "@toddle-edu/ds-theme";
import { getTestId } from "../../../Utils/commonHelpers";
import { TextInput } from "../../../deprecated/TextInput";
import { Tooltip } from "../../../deprecated/Tooltip";
import { processEmojiData, searchEmojis, getRecentEmojis, addToRecent, CATEGORY_ICONS, isTypingKey, findEmojiBelow, findEmojiAbove, getCategoryName, findCategoryButton, getActiveCategoryOnScroll, buildCategoryIndexRanges, getNextEmojiIndex, getPreviousEmojiIndex, } from "../Utils";
export const EmojiPickerMenu = ({ maxEmojiVersion, testId, excludedEmojis = ["middle_finger"], onEmojiSelect, }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("recent");
    const [recentEmojiIds, setRecentEmojiIds] = useState([]);
    const [focusedCategoryId, setFocusedCategoryId] = useState("");
    const lastFocusedEmojiRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const categoryRefs = useRef({});
    const isScrollingProgrammatically = useRef(false);
    const categoryChangedProgrammatically = useRef(false);
    const searchInputRef = useRef(null);
    const categoryNavRef = useRef(null);
    // Process emoji data once
    const { categories, emojiMap } = useMemo(() => processEmojiData(maxEmojiVersion, excludedEmojis), [maxEmojiVersion, excludedEmojis]);
    // Load recent emojis on mount
    useEffect(() => {
        setRecentEmojiIds(getRecentEmojis());
    }, []);
    // Search results
    const searchResults = useMemo(() => {
        if (!searchQuery.trim())
            return [];
        return searchEmojis(searchQuery, emojiMap);
    }, [searchQuery, emojiMap]);
    // Clear last focused emoji when search query changes
    useEffect(() => {
        if (searchQuery.trim()) {
            lastFocusedEmojiRef.current = null;
        }
    }, [searchQuery]);
    // All categories including recent
    const allCategories = useMemo(() => {
        const recentCategory = {
            id: "recent",
            emojis: recentEmojiIds,
        };
        return [recentCategory, ...categories];
    }, [categories, recentEmojiIds]);
    // Build category index ranges for navigation
    const categoryIndexRanges = useMemo(() => buildCategoryIndexRanges(allCategories), [allCategories]);
    // Track focus within emoji grid container
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container)
            return;
        const handleKeyDown = (e) => {
            var _a;
            const target = e.target;
            // Only handle keys when focus is on an emoji button
            if (target.tagName !== "BUTTON" || !container.contains(target))
                return;
            // Store the currently focused emoji
            lastFocusedEmojiRef.current = target;
            // Handle Tab navigation
            if (e.key === "Tab") {
                e.preventDefault();
                if (e.shiftKey) {
                    // Shift+Tab: Move focus to search input
                    (_a = searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                }
                else {
                    // Tab: Move focus to the selected category button
                    const selectedCategoryButton = findCategoryButton(activeCategory, categoryNavRef.current);
                    if (selectedCategoryButton) {
                        selectedCategoryButton.focus();
                    }
                }
                return;
            }
            // Check if user is typing (alphanumeric, space, or backspace/delete)
            if (isTypingKey(e)) {
                e.preventDefault();
                // Move focus to search input
                const input = searchInputRef.current;
                if (input) {
                    input.focus();
                    // Update search query based on key
                    setSearchQuery((prev) => {
                        if (e.key === "Backspace") {
                            return prev.slice(0, -1);
                        }
                        else if (e.key === "Delete") {
                            return "";
                        }
                        else if (e.key.length === 1) {
                            return prev + e.key;
                        }
                        return prev;
                    });
                }
                return;
            }
            const allEmojis = Array.from(container.querySelectorAll("button"));
            const currentIndex = allEmojis.indexOf(target);
            if (currentIndex === -1)
                return;
            let nextEmojiIndex = null;
            switch (e.key) {
                case "ArrowRight":
                    e.preventDefault();
                    nextEmojiIndex = getNextEmojiIndex(currentIndex, allEmojis.length);
                    break;
                case "ArrowLeft":
                    e.preventDefault();
                    nextEmojiIndex = getPreviousEmojiIndex(currentIndex, allEmojis.length);
                    break;
                case "ArrowDown":
                    e.preventDefault();
                    nextEmojiIndex = findEmojiBelow(currentIndex, categoryIndexRanges);
                    break;
                case "ArrowUp":
                    e.preventDefault();
                    nextEmojiIndex = findEmojiAbove(currentIndex, categoryIndexRanges);
                    break;
                default:
                    return;
            }
            if (nextEmojiIndex !== null) {
                const nextEmoji = allEmojis[nextEmojiIndex];
                if (nextEmoji) {
                    nextEmoji.focus();
                    // Scroll the button into view if needed
                    nextEmoji.scrollIntoView({ block: "nearest", behavior: "smooth" });
                }
            }
        };
        container.addEventListener("keydown", handleKeyDown);
        return () => {
            container.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeCategory, categoryIndexRanges]);
    // Track focus entering the emoji grid from search input
    useEffect(() => {
        const searchInput = searchInputRef.current;
        if (!searchInput)
            return;
        const handleSearchKeyDown = (e) => {
            if (e.key === "Tab" && !e.shiftKey) {
                // Tab from search to emojis - restore last focused emoji if available
                const container = scrollContainerRef.current;
                if (!container)
                    return;
                const lastFocusedEmoji = lastFocusedEmojiRef.current;
                // Check if last focused emoji still exists in DOM
                if (lastFocusedEmoji && container.contains(lastFocusedEmoji)) {
                    e.preventDefault();
                    lastFocusedEmoji.focus();
                }
            }
        };
        searchInput.addEventListener("keydown", handleSearchKeyDown);
        return () => {
            searchInput.removeEventListener("keydown", handleSearchKeyDown);
        };
    }, []);
    // Track focus and handle keyboard navigation in category navigation bar
    useEffect(() => {
        const categoryNav = categoryNavRef.current;
        if (!categoryNav)
            return;
        const handleCategoryKeyDown = (e) => {
            const target = e.target;
            // Only handle keys when focus is on a category button
            if (target.tagName !== "BUTTON" || !categoryNav.contains(target))
                return;
            const allCategoryButtons = Array.from(categoryNav.querySelectorAll("button"));
            const currentIndex = allCategoryButtons.indexOf(target);
            if (currentIndex === -1)
                return;
            let nextButton = null;
            switch (e.key) {
                case "ArrowRight":
                    e.preventDefault();
                    // Move to next category button, wrap to first if at end
                    nextButton =
                        allCategoryButtons[currentIndex + 1] || allCategoryButtons[0];
                    break;
                case "ArrowLeft":
                    e.preventDefault();
                    // Move to previous category button, wrap to last if at start
                    nextButton =
                        allCategoryButtons[currentIndex - 1] ||
                            allCategoryButtons[allCategoryButtons.length - 1];
                    break;
                case "Enter":
                    e.preventDefault();
                    // Trigger click on the category button to select it
                    target.click();
                    break;
                case "Tab":
                    if (e.shiftKey) {
                        e.preventDefault();
                        const activeCategoryElement = categoryRefs.current[activeCategory];
                        if (activeCategoryElement) {
                            const lastFocusedEmoji = lastFocusedEmojiRef.current;
                            // If category was changed programmatically (user clicked category button),
                            // focus the first emoji of that category
                            if (categoryChangedProgrammatically.current) {
                                const firstEmoji = activeCategoryElement.querySelector("button");
                                if (firstEmoji) {
                                    firstEmoji.focus();
                                    categoryChangedProgrammatically.current = false;
                                }
                            }
                            // If category was not changed (natural scrolling),
                            // restore last focused emoji even if it's not in the active category
                            else if (lastFocusedEmoji) {
                                lastFocusedEmoji.focus();
                            }
                            // Fallback: No last focused emoji, use first of active category
                            else {
                                const firstEmoji = activeCategoryElement.querySelector("button");
                                if (firstEmoji) {
                                    firstEmoji.focus();
                                }
                            }
                        }
                    }
                    // Regular Tab: Allow default behavior (move to next focusable element)
                    return;
                default:
                    return;
            }
            if (nextButton) {
                nextButton.focus();
            }
        };
        categoryNav.addEventListener("keydown", handleCategoryKeyDown);
        return () => {
            categoryNav.removeEventListener("keydown", handleCategoryKeyDown);
        };
    }, [activeCategory]);
    // Handle emoji selection
    const handleEmojiClick = useCallback((emojiId) => {
        const emoji = emojiMap.get(emojiId);
        if (!emoji)
            return;
        // Add to recent
        addToRecent(emojiId);
        setRecentEmojiIds(getRecentEmojis());
        // Call callbacks
        onEmojiSelect === null || onEmojiSelect === void 0 ? void 0 : onEmojiSelect(emoji);
    }, [emojiMap, onEmojiSelect]);
    // Handle scroll to update active category
    const handleScroll = useCallback(() => {
        if (isScrollingProgrammatically.current)
            return;
        const container = scrollContainerRef.current;
        if (!container)
            return;
        const containerRect = container.getBoundingClientRect();
        const activeCategoryId = getActiveCategoryOnScroll(allCategories, categoryRefs.current, containerRect);
        setActiveCategory((prev) => {
            if (activeCategoryId !== prev) {
                return activeCategoryId;
            }
            return prev;
        });
    }, [allCategories]);
    // Scroll to category when category button is clicked
    const scrollToCategory = useCallback((categoryId) => {
        const element = categoryRefs.current[categoryId];
        if (!element)
            return;
        isScrollingProgrammatically.current = true;
        categoryChangedProgrammatically.current = true;
        element.scrollIntoView({ behavior: "auto", block: "nearest" });
        isScrollingProgrammatically.current = false;
        setActiveCategory(categoryId);
    }, []);
    // ------------- CSS CLASSES ---------------- //
    const emojiPickerContainerClass = "emojiPickerMenu flex flex-col w-[324px] h-[342px] bg-surface-primary-enabled rounded-2 shadow-2-bottom";
    const scrollContainerClass = cx("flex flex-col flex-1 gap-2.5 overflow-y-auto px-3");
    const emojiButtonClass = "emojiButton h-7 w-7 flex items-center justify-center text-[20px] hover:bg-surface-primary-hover rounded-1 cursor-pointer";
    const categoryTitleClass = "text-label-s text-secondary bg-surface-primary-enabled sticky top-0 pb-2 z-10";
    const searchContainerClass = cx("h-full", {
        "pb-2.5": searchResults.length === 0,
    });
    /**
     * This effect will focus the search input when the component mounts
     * Adding a setTimeout for RTE, where without the setTimeout, the focus does not
     * shift to the search input.
     */
    useEffect(() => {
        setTimeout(() => {
            var _a;
            (_a = searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        });
    }, []);
    //   Function to render each emoji button
    const renderEmoji = (emojiId, emoji) => {
        return (React.createElement("button", { key: emojiId, className: emojiButtonClass, onClick: () => handleEmojiClick(emojiId), "aria-label": emoji.name + " Emoji", type: "button" }, emoji.native));
    };
    //   Emoji Picker Container
    return (React.createElement("div", { className: emojiPickerContainerClass, "data-test-id": getTestId({ testId, appendText: `emoji-picker-menu` }) },
        React.createElement("div", { className: "emojiPickerSearch px-3 pt-3 pb-2.5" },
            React.createElement(TextInput, { ref: searchInputRef, placeholder: "Search..", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), leadingIcon: React.createElement(SearchOutlined, null), onLeadingIconClick: () => { var _a; return (_a = searchInputRef.current) === null || _a === void 0 ? void 0 : _a.focus(); }, dsVersion: "2.0", size: "medium", testId: getTestId({ testId, appendText: `search-input` }) })),
        React.createElement("div", { ref: scrollContainerRef, className: scrollContainerClass, onScroll: handleScroll }, searchQuery.trim() ? (
        // Search Results
        React.createElement("div", { className: searchContainerClass }, searchResults.length > 0 ? (React.createElement("div", null,
            React.createElement("div", { className: categoryTitleClass }, "Search Results"),
            React.createElement("div", { className: "grid grid-cols-9 gap-1.5 pb-2.5" }, searchResults.map((emoji) => {
                // Render Searched Emoji
                return renderEmoji(emoji.id, emoji);
            })))) : (React.createElement("div", { className: "h-full w-full flex flex-col items-center justify-center gap-4" },
            React.createElement("img", { width: 190, height: 90, src: NoSearchResultsIllustration, alt: "No search results" }),
            React.createElement("div", { className: "text-center" },
                React.createElement("div", { className: "text-label text-primary" }, "No results found"),
                React.createElement("div", { className: "text-body text-secondary" }, "Try using different keywords")))))) : (
        // Categories
        allCategories.map((category) => (React.createElement("div", { key: category.id, ref: (el) => (categoryRefs.current[category.id] = el) },
            React.createElement("div", { className: categoryTitleClass }, getCategoryName(category.id)),
            React.createElement("div", { className: "grid grid-cols-9 gap-1.5" }, category.emojis.map((emojiId) => {
                const emoji = emojiMap.get(emojiId);
                if (!emoji)
                    return null;
                //   Render Emoji
                return renderEmoji(emojiId, emoji);
            }))))))),
        !searchQuery.trim() && (React.createElement("div", { ref: categoryNavRef, className: "flex gap-1.5 items-center py-2 px-3 bg-surface-primary-enabled border-t-0.5 border-secondary rounded-b-2" }, allCategories.map((category) => {
            const icon = CATEGORY_ICONS[category.id];
            if (!icon)
                return null;
            const isCategorySelected = activeCategory === category.id;
            const isCategoryFocused = focusedCategoryId === category.id;
            const shouldBeFocusable = isCategorySelected || isCategoryFocused;
            const categoryButtonClasses = cx("categoryButton p-1.5 flex items-center justify-center rounded-1", isCategorySelected
                ? "bg-surface-primary-active icon-primary"
                : "hover:bg-surface-primary-hover icon-secondary");
            return (React.createElement(Tooltip, { tooltip: getCategoryName(category.id), key: category.id, dsVersion: "2.0" },
                React.createElement("button", { className: categoryButtonClasses, "aria-pressed": isCategorySelected, onClick: () => scrollToCategory(category.id), onFocus: () => setFocusedCategoryId(category.id), onBlur: () => setFocusedCategoryId(""), "aria-label": getCategoryName(category.id), id: category.id, tabIndex: shouldBeFocusable ? 0 : -1 }, React.cloneElement(icon, {
                    className: isCategorySelected
                        ? "icon-primary"
                        : "icon-secondary",
                    size: "xxx-small",
                }))));
        })))));
};
//# sourceMappingURL=EmojiPickerMenu.js.map