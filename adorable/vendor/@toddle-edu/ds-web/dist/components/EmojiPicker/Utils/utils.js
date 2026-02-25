import * as emojiData from "@emoji-mart/data";
import { CATEGORY_NAMES } from "./constants";
const data = emojiData;
// Maximum emoji version to support
const MAX_EMOJI_VERSION = 13.1;
// Local storage key for recent emojis
const RECENT_EMOJIS_KEY = "emoji-picker-recent";
/**
 * There will be maximum 3 rows of recently used emojis
 * Each row can have 9 emojis, therefore 9 x 3 = 27 Recent Emojis
 */
const MAX_RECENT_EMOJIS = 27;
// Default emojis to show when there are no recently used emojis
const DEFAULT_RECENT_EMOJIS = ["+1", "grinning"];
// ----------------------------------------------------------------------------- //
/**
 * Process emoji-mart data and filter by version and excluded emojis.
 * Returns categories with emojis filtered by maxVersion and a map of all emoji data.
 * @param maxVersion - Maximum emoji version to support (default: 13.1)
 * @param excludedEmojis - Array of emoji IDs or native emojis to exclude (e.g., ["middle_finger", "🖕🏻"])
 */
export const processEmojiData = (maxVersion = MAX_EMOJI_VERSION, excludedEmojis = []) => {
    var _a;
    const emojiMap = new Map();
    const categories = [];
    // Create a Set of excluded emojis for efficient lookup
    const excludedSet = new Set(excludedEmojis);
    // Filter emojis by version and build categories
    for (const category of data.categories) {
        const filteredEmojiIds = [];
        for (const emojiId of category.emojis) {
            const emoji = data.emojis[emojiId];
            // Skip if emoji doesn't exist or has no skin data
            if (!((_a = emoji === null || emoji === void 0 ? void 0 : emoji.skins) === null || _a === void 0 ? void 0 : _a[0]))
                continue;
            // Skip emojis newer than maxVersion
            if (emoji.version > maxVersion)
                continue;
            const nativeEmoji = emoji.skins[0].native;
            // Skip if emoji is in the excluded list (by ID or native)
            if (excludedSet.has(emojiId) || excludedSet.has(nativeEmoji)) {
                continue;
            }
            // Add emoji to map
            emojiMap.set(emojiId, {
                id: emojiId,
                name: emoji.name,
                native: nativeEmoji,
                keywords: emoji.keywords || [],
                version: emoji.version,
                unified: emoji.skins[0].unified,
            });
            filteredEmojiIds.push(emojiId);
        }
        // Only include categories that have emojis after filtering
        if (filteredEmojiIds.length > 0) {
            categories.push({
                id: category.id,
                emojis: filteredEmojiIds,
            });
        }
    }
    return { categories, emojiMap };
};
// Search emojis by query
export const searchEmojis = (query, emojiMap) => {
    if (query.trim().length === 0)
        return [];
    const searchTerm = query.toLowerCase().trim();
    const results = [];
    for (const emoji of emojiMap.values()) {
        // Search in name, id, and keywords
        const matchesName = emoji.name.toLowerCase().includes(searchTerm);
        const matchesId = emoji.id.toLowerCase().includes(searchTerm);
        const matchesKeywords = emoji.keywords.some((keyword) => keyword.toLowerCase().includes(searchTerm));
        if (matchesName || matchesId || matchesKeywords) {
            results.push(emoji);
        }
    }
    return results;
};
/**
 * Get recent emojis from localStorage
 */
export const getRecentEmojis = () => {
    try {
        const stored = localStorage.getItem(RECENT_EMOJIS_KEY);
        const recentEmojis = stored ? JSON.parse(stored) : [];
        // Return default emojis if no recent emojis exist
        return recentEmojis.length > 0 ? recentEmojis : DEFAULT_RECENT_EMOJIS;
    }
    catch (_a) {
        return DEFAULT_RECENT_EMOJIS;
    }
};
/**
 * Add emoji to recent list
 * Recently used emojis are stored in localStorage under the key "emoji-picker-recent".
 */
export const addToRecent = (emojiId) => {
    try {
        const recent = getRecentEmojis();
        // Remove if already exists
        const filtered = recent.filter((id) => id !== emojiId);
        // Add to beginning
        const updated = [emojiId, ...filtered].slice(0, MAX_RECENT_EMOJIS);
        localStorage.setItem(RECENT_EMOJIS_KEY, JSON.stringify(updated));
    }
    catch (_a) {
        // Silently fail if localStorage is not available
    }
};
/**
 * Get category display name from CATEGORY_NAMES constant
 */
export const getCategoryName = (categoryId) => {
    return CATEGORY_NAMES[categoryId] || categoryId;
};
/**
 * Find category button by category ID within a container
 */
export const findCategoryButton = (categoryId, container) => {
    const scope = container || document;
    return scope.querySelector(`#${categoryId}`);
};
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
export const getActiveCategoryOnScroll = (categories, categoryRefs, containerRect) => {
    let activeCategory = "recent"; // Default to first category
    // Iterate in reverse order to find the last category whose top has passed the container top
    for (let i = categories.length - 1; i >= 0; i--) {
        const category = categories[i];
        const element = categoryRefs[category.id];
        if (!element)
            continue;
        const rect = element.getBoundingClientRect();
        // If category top has passed (or is above) the container top, it's the active one
        if (rect.top <= containerRect.top) {
            activeCategory = category.id;
            break;
        }
    }
    return activeCategory;
};
//# sourceMappingURL=utils.js.map