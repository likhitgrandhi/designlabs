import React from "react";
declare type SearchInputSizeType = "small" | "medium" | "large";
declare type PROPS_TO_OMIT = "placeholder" | "size" | "onChange" | "value";
export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, PROPS_TO_OMIT> {
    size?: SearchInputSizeType;
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    autoFocus?: boolean;
    chip?: React.ReactElement;
    isDropdownSearch?: boolean;
    testId?: string;
    disableDebounceOnSearch?: boolean;
    disabled?: boolean;
    focusSearchBySlash?: boolean;
}
export declare const SearchInput: React.ForwardRefExoticComponent<SearchInputProps & React.RefAttributes<HTMLInputElement>>;
export {};
