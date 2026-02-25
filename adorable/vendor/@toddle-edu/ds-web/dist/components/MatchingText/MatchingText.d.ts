/// <reference types="react" />
import { WithDsVersionProp } from "../../Utils/commonTypes";
export interface MatchingTextProps {
    searchText: string;
    size?: "small" | "medium" | "large";
    text: string;
}
declare const MatchingTextSelector: {
    ({ dsVersion, ...rest }: MatchingTextProps & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { MatchingTextSelector as MatchingText };
