/// <reference types="react" />
import { OptionComponentProps } from "./SideNavigation";
import { SideNavigationProps } from "../../components/SideNavigation";
export declare const renderSliderSubmenuHeader: (keyedOptions: any, key: string, _isDisabled: boolean, theme: "dark" | "subtle" | "white" | undefined, isOptionSelected: boolean, setRootNodeKey: (key: string) => void, setSliderSubemenuHeader: Function, onBackClickCallback: (key: string) => void, rootKey: string, testId?: string | undefined) => JSX.Element;
export declare const TierOneOption: ({ option: { key, title, subtext, isDivider, prefix, suffix, isDisabled, isSliderSubmenu, children, isArchived, hasCheckbox, }, theme, onClick, selectedOptionKey, isParentDisabled, options, rootKey, showSuffixOnHover, testId, parentHasCheckbox, onCheckboxClick, checkboxesState, showCheckboxesForAll, }: OptionComponentProps & SideNavigationProps) => JSX.Element;
