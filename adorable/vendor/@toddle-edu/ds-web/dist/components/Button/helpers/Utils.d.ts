import { ButtonV2VariantType } from "./ButtonV2CommonStyles";
export declare const isV2CompatibleVariant: (variant: string | undefined) => ButtonV2VariantType;
/**
 * Extracts the icon name from an icon component
 * Extracts from displayName patterns:
 * - "WithSystemIcon(IconName)"
 * - "WithColoredIcon(IconName)"
 */
export declare const getIconName: (icon: React.ReactElement) => string;
