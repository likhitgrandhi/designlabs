import type { Category } from "@emoji-mart/data";
export interface EmojiData {
    id: string;
    name: string;
    native: string;
    keywords: string[];
    version: number;
    unified: string;
}
/**
 * Process emoji-mart data and filter by version and excluded emojis.
 * Returns categories with emojis filtered by maxVersion and a map of all emoji data.
 * @param maxVersion - Maximum emoji version to support (default: 13.1)
 * @param excludedEmojis - Array of emoji IDs or native emojis to exclude (e.g., ["middle_finger", "🖕🏻"])
 */
export declare const processEmojiData: (maxVersion?: number, excludedEmojis?: string[]) => {
    categories: Category[];
    emojiMap: Map<string, EmojiData>;
};
export declare const searchEmojis: (query: string, emojiMap: Map<string, EmojiData>) => EmojiData[];
/**
 * Get recent emojis from localStorage
 */
export declare const getRecentEmojis: () => string[];
/**
 * Add emoji to recent list
 * Recently used emojis are stored in localStorage under the key "emoji-picker-recent".
 */
export declare const addToRecent: (emojiId: string) => void;
/**
 * Get category display name from CATEGORY_NAMES constant
 */
export declare const getCategoryName: (categoryId: string) => string;
/**
 * Find category button by category ID within a container
 */
export declare const findCategoryButton: (categoryId: string, container?: HTMLElement | null | undefined) => HTMLButtonElement | null;
/**
 * Get the active category based on scroll position
 *
 * A category becomes active when its top edge has scrolled past (or is above)
 * the container's top edge. This provides clear, predictable highlighting that
 * matches user expectations: "I'm in this section because I scrolled past its start."
 *
 * @param categories - Array of emoji categories
 * @param categoryRefs - Map of category IDs to their DOM elements
 * @param containerRect - The bounding rectangle of the scroll container
 * @returns The ID of the active category
 */
export declare const getActiveCategoryOnScroll: (categories: Category[], categoryRefs: Record<string, HTMLDivElement | null>, containerRect: DOMRect) => string;
