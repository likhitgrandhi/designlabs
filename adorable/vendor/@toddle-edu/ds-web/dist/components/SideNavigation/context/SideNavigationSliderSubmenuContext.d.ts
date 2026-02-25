import { RefObject } from "react";
export interface SliderSubmenuContextInterface {
    setSliderSubemenuHeader: Function;
    rootNodeKey: string;
    setRootNodeKey: (key: string) => void;
    onBackClickCallback: (key: string) => void;
    activeItemKey: string;
    setActiveItemKey: (key: string) => void;
    hasAnActiveCascadingMenu: boolean;
    setHasAnActiveCascadingMenu: (hasAnActiveCascadingMenu: boolean) => void;
    isMatchingTextEnabled: boolean;
    isSideNavCollapsed: boolean;
    isSideNavExpandedCompletely: boolean;
    searchText: string;
    sideNavigationRef: RefObject<HTMLDivElement> | null;
    sideNavigationListRef: RefObject<HTMLDivElement> | null;
    headerCascadingMenuSearchText?: string;
    setHeaderCascadingMenuSearchText?: (text: string) => void;
    theme: "light" | "subtle";
}
declare const SliderSubmenuContext: import("react").Context<SliderSubmenuContextInterface>;
export declare const useSliderSubmenuContext: () => SliderSubmenuContextInterface;
export default SliderSubmenuContext;
