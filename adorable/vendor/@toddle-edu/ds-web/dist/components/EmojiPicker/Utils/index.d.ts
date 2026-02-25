export { processEmojiData, searchEmojis, addToRecent, getRecentEmojis, getCategoryName, findCategoryButton, getActiveCategoryOnScroll, } from "./utils";
export type { EmojiData } from "./utils";
export { CATEGORY_ICONS, CATEGORY_NAMES } from "./constants";
export { isTypingKey, findEmojiBelow, findEmojiAbove, buildCategoryIndexRanges, getNextEmojiIndex, getPreviousEmojiIndex, } from "./keyboardNavigation";
export type { CategoryIndexRange } from "./keyboardNavigation";
