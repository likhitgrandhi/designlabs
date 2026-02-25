import React from "react";
import { ChecklistOptionInterface, ChecklistItemWrapperProps, PrefixElementConfig } from "../types";
import { PrefixSizeType } from "../../../Utils/commonTypes";
/**
 * VirtualizedItem Component
 *
 * A unified component that renders different item types (All, Group, Regular)
 * based on the provided props. Uses memoization for optimal performance.
 */
interface VirtualizedItemProps {
    itemType: "all" | "group" | "regular";
    selectedValues: string[];
    isPrefixElementPresent: boolean;
    preparePrefixElementConfig: (prefixElement: React.ReactElement | undefined, iconSize: PrefixSizeType) => PrefixElementConfig;
    renderPrefixElement: (config: PrefixElementConfig) => React.ReactNode;
    ChecklistItemWrapper: React.FC<ChecklistItemWrapperProps>;
    allOptionLabel?: string;
    enabledOptions?: string[];
    allOptionPrefix?: React.ReactElement;
    options?: ChecklistOptionInterface[];
    onSelectAllClick?: () => void;
    option?: ChecklistOptionInterface;
    onItemClick?: (value: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    onGroupClick?: (value: string[]) => void;
}
declare const VirtualizedItem: React.NamedExoticComponent<VirtualizedItemProps>;
export { VirtualizedItem };
