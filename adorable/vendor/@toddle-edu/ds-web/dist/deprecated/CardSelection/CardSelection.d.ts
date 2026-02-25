/// <reference types="react" />
import { WithDsVersionProp } from "../../Utils/commonTypes";
import { CardSelectionProps } from "../../components/CardSelection";
declare const CardSelectionSelector: {
    (props: CardSelectionProps & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { CardSelectionSelector as CardSelection };
