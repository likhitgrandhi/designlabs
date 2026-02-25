/// <reference types="react" />
import { DragAndDropListProps } from "./Util/commonTypes";
import { Extends, SizeType, WithDsVersionProp } from "../../Utils/commonTypes";
import { DragAndDropListPropsV2 } from "../../components/DragAndDropList";
export interface LegacyDragAndDropListProps extends DragAndDropListProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the DragAndDropListPropsV2 component instead.
     */
    _legacy_size?: Extends<SizeType, "large" | "medium">;
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the DragAndDropListPropsV2 component instead.
     */
    _legacy_paddingY: string;
}
declare const DragAndDropSelector: {
    (props: (DragAndDropListProps | LegacyDragAndDropListProps | DragAndDropListPropsV2) & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { DragAndDropSelector as DragAndDropList };
