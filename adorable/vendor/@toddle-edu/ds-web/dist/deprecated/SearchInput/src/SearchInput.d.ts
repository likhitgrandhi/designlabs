import React from "react";
import { SizeType, Extends, WithDsVersionProp } from "../../../Utils/commonTypes";
import { SearchInputV2Props } from "../../../components/SearchInput";
declare type SearchInputSizeType = Extends<SizeType, "small" | "medium" | "large" | "x-large">;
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
    focusSearchBySlash?: boolean;
}
export interface LegacySearchInputProps extends SearchInputProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the SearchInputV2 component instead.
     */
    _legacy_size?: SearchInputSizeType;
}
declare const SearchInputSelector: React.ForwardRefExoticComponent<((SearchInputV2Props | SearchInputProps | LegacySearchInputProps) & WithDsVersionProp) & React.RefAttributes<HTMLInputElement>>;
export { SearchInputSelector as SearchInput };
