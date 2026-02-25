/// <reference types="react" />
import { CropModalPropsV2 } from "../../../components/Upload";
import { WithDsVersionProp } from "../../../Utils/commonTypes";
export interface CropModalProps {
    image?: string;
    onAdd?: (image: string) => void;
    onClose?: () => void;
    ratio?: string;
    enableCropModal?: boolean;
    title?: string;
    testId?: string;
    restrictCroppingToImage?: boolean;
    enableFreeCropping?: boolean;
    lang?: string;
}
declare const CropModalSelector: {
    (props: (CropModalProps | CropModalPropsV2) & WithDsVersionProp): JSX.Element;
    displayName: string;
};
export { CropModalSelector as CropModal };
