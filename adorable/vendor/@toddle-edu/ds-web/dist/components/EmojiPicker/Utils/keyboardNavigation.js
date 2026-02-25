// Number of columns in the emoji grid (fixed 9-column layout)
const GRID_COLUMNS = 9;
/**
 * Check if a keyboard event represents a typing action
 *
 * Determines if the user is trying to type text rather than navigate.
 * Used to automatically focus the search input when user starts typing.
 *
 * @param e - The keyboard event to check
 * @returns true if the key is alphanumeric, backspace, or delete without modifier keys
 */
export const isTypingKey = (e) => {
    return ((e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) ||
        e.key === "Backspace" ||
        e.key === "Delete");
};
/**
 * Build category index ranges from emoji categories
 *
 * Creates a map of category index ranges by calculating start and end indices
 * for each category in the flattened emoji list.
 *
 * @param categories - Array of categories with their emoji lists
 * @returns Array of CategoryIndexRange objects with calculated indices
 */
export const buildCategoryIndexRanges = (categories) => {
    const indexRanges = [];
    let currentIndex = 0;
    for (const category of categories) {
        const emojiCount = category.emojis.length;
        if (emojiCount > 0) {
            indexRanges.push({
                categoryId: category.id,
                startIndex: currentIndex,
                endIndex: currentIndex + emojiCount - 1,
            });
            currentIndex += emojiCount;
        }
    }
    return indexRanges;
};
/**
 * Find which category index range contains a given index
 *
 * @param index - The emoji index to look up
 * @param indexRanges - Array of category index ranges
 * @returns The CategoryIndexRange containing the index, or null if not found
 */
const findCategoryIndexRange = (index, indexRanges) => {
    return (indexRanges.find((range) => index >= range.startIndex && index <= range.endIndex) || null);
};
/**
 * Get the column position (0-8) of an emoji within its category
 *
 * @param index - The global emoji index
 * @param categoryStart - The start index of the category
 * @returns Column position from 0 to 8
 */
const getColumn = (index, categoryStart) => {
    const positionInCategory = index - categoryStart;
    return positionInCategory % GRID_COLUMNS;
};
/**
 * Navigate to the next emoji with wrapping (right arrow key)
 *
 * @param currentIndex - Current emoji index
 * @param totalEmojis - Total number of emojis
 * @returns Index of the next emoji (wraps to 0 if at end)
 */
export const getNextEmojiIndex = (currentIndex, totalEmojis) => {
    return currentIndex + 1 < totalEmojis ? currentIndex + 1 : 0;
};
/**
 * Navigate to the previous emoji with wrapping (left arrow key)
 *
 * @param currentIndex - Current emoji index
 * @param totalEmojis - Total number of emojis
 * @returns Index of the previous emoji (wraps to last if at start)
 */
export const getPreviousEmojiIndex = (currentIndex, totalEmojis) => {
    return currentIndex - 1 >= 0 ? currentIndex - 1 : totalEmojis - 1;
};
/**
 * Find the emoji below the current position (down arrow key)
 *
 * Grid-based navigation with category awareness:
 * 1. Within same category: Move down one row (index + 9)
 * 2. At category boundary: Jump to next category's first row, same column
 * 3. If column doesn't exist in next category: Use first emoji
 * 4. At end of all categories: Wrap to very first emoji
 *
 * @param currentIndex - Current emoji index
 * @param indexRanges - Array of category index ranges
 * @returns Index of emoji below, or null if navigation failed
 */
export const findEmojiBelow = (currentIndex, indexRanges) => {
    const currentCategory = findCategoryIndexRange(currentIndex, indexRanges);
    if (!currentCategory)
        return null;
    const currentColumn = getColumn(currentIndex, currentCategory.startIndex);
    const nextRowIndex = currentIndex + GRID_COLUMNS;
    // Within same category - move down one row
    if (nextRowIndex <= currentCategory.endIndex) {
        return nextRowIndex;
    }
    // At category boundary - jump to next category
    const currentCategoryIndex = indexRanges.indexOf(currentCategory);
    const nextCategory = indexRanges[currentCategoryIndex + 1];
    if (!nextCategory) {
        // No next category - wrap to first emoji
        return 0;
    }
    // Try same column in next category's first row
    const targetIndex = nextCategory.startIndex + currentColumn;
    // If column doesn't exist in next category (e.g., next category has fewer emojis)
    if (targetIndex > nextCategory.endIndex) {
        return nextCategory.startIndex;
    }
    return targetIndex;
};
/**
 * Find the emoji above the current position (up arrow key)
 *
 * Grid-based navigation with category awareness:
 * 1. Within same category: Move up one row (index - 9)
 * 2. At category boundary: Jump to previous category's last row, same column
 * 3. If column doesn't exist in last row: Try 2nd-to-last row
 * 4. If still doesn't exist: Use last emoji of previous category
 * 5. At start of all categories: Wrap to very last emoji
 *
 * @param currentIndex - Current emoji index
 * @param indexRanges - Array of category index ranges
 * @returns Index of emoji above, or null if navigation failed
 */
export const findEmojiAbove = (currentIndex, indexRanges) => {
    var _a, _b;
    const currentCategory = findCategoryIndexRange(currentIndex, indexRanges);
    if (!currentCategory)
        return null;
    const currentColumn = getColumn(currentIndex, currentCategory.startIndex);
    const prevRowIndex = currentIndex - GRID_COLUMNS;
    // Within same category - move up one row
    if (prevRowIndex >= currentCategory.startIndex) {
        return prevRowIndex;
    }
    // At category boundary - jump to previous category
    const currentCategoryIndex = indexRanges.indexOf(currentCategory);
    const prevCategory = indexRanges[currentCategoryIndex - 1];
    // No previous category - wrap to last emoji
    if (!prevCategory) {
        return (_b = (_a = indexRanges[indexRanges.length - 1]) === null || _a === void 0 ? void 0 : _a.endIndex) !== null && _b !== void 0 ? _b : null;
    }
    // Calculate last row's start in previous category
    const categoryLength = prevCategory.endIndex - prevCategory.startIndex + 1;
    const numberOfRows = Math.ceil(categoryLength / GRID_COLUMNS);
    const lastRowStart = prevCategory.startIndex + (numberOfRows - 1) * GRID_COLUMNS;
    const targetIndex = lastRowStart + currentColumn;
    // Column exists in last row - use it
    if (targetIndex <= prevCategory.endIndex) {
        return targetIndex;
    }
    // Column doesn't exist in last row - try 2nd-to-last row
    if (numberOfRows > 1) {
        const secondToLastRowStart = prevCategory.startIndex + (numberOfRows - 2) * GRID_COLUMNS;
        const fallbackIndex = secondToLastRowStart + currentColumn;
        if (fallbackIndex >= secondToLastRowStart &&
            fallbackIndex <= prevCategory.endIndex) {
            return fallbackIndex;
        }
    }
    // Column doesn't exist anywhere - use last emoji
    return prevCategory.endIndex;
};
//# sourceMappingURL=keyboardNavigation.js.map