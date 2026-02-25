export const isV2CompatibleVariant = (variant) => !!variant &&
    ["progressive", "primary", "neutral", "destructive", "toddle-buddy"].includes(variant)
    ? variant
    : "primary";
/**
 * Extracts the icon name from an icon component
 * Extracts from displayName patterns:
 * - "WithSystemIcon(IconName)"
 * - "WithColoredIcon(IconName)"
 */
export const getIconName = (icon) => {
    const iconType = icon.type;
    const displayName = iconType === null || iconType === void 0 ? void 0 : iconType.displayName;
    if (!displayName)
        return "Icon";
    // Extract from "WithSystemIcon(IconName)" or "WithColoredIcon(IconName)" pattern
    const match = /\((.*?)\)/.exec(displayName);
    return (match === null || match === void 0 ? void 0 : match[1]) || "Icon";
};
//# sourceMappingURL=Utils.js.map