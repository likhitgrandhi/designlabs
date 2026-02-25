/**
 * Category index range for keyboard navigation
 * Tracks the start and end indices for each emoji category in the flattened emoji list
 */
export interface CategoryIndexRange {
    categoryId: string;
    startIndex: number;
    endIndex: number;
}
/**
 * Check if a keyboard event represents a typing action
 *
 * Determines if the user is trying to type text rather than navigate.
 * Used to automatically focus the search input when user starts typing.
 *
 * @param e - The keyboard event to check
 * @returns true if the key is alphanumeric, backspace, or delete without modifier keys
 */
export declare const isTypingKey: (e: KeyboardEvent) => boolean;
/**
 * Build category index ranges from emoji categories
 *
 * Creates a map of category index ranges by calculating start and end indices
 * for each category in the flattened emoji list.
 *
 * @param categories - Array of categories with their emoji lists
 * @returns Array of CategoryIndexRange objects with calculated indices
 */
export declare const buildCategoryIndexRanges: (categories: Array<{
    id: string;
    emojis: string[];
}>) => CategoryIndexRange[];
/**
 * Navigate to the next emoji with wrapping (right arrow key)
 *
 * @param currentIndex - Current emoji index
 * @param totalEmojis - Total number of emojis
 * @returns Index of the next emoji (wraps to 0 if at end)
 */
export declare const getNextEmojiIndex: (currentIndex: number, totalEmojis: number) => number;
/**
 * Navigate to the previous emoji with wrapping (left arrow key)
 *
 * @param currentIndex - Current emoji index
 * @param totalEmojis - Total number of emojis
 * @returns Index of the previous emoji (wraps to last if at start)
 */
export declare const getPreviousEmojiIndex: (currentIndex: number, totalEmojis: number) => number;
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
export declare const findEmojiBelow: (currentIndex: number, indexRanges: CategoryIndexRange[]) => number | null;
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
export declare const findEmojiAbove: (currentIndex: number, indexRanges: CategoryIndexRange[]) => number | null;
