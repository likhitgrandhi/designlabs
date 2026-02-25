/// <reference types="react" />
import { AspectRatioType } from "../../../Utils/commonTypes";
export interface CropModalPropsV2 {
    image?: string;
    onAdd?: (image: string) => void;
    onClose?: () => void;
    ratio?: AspectRatioType | string;
    title?: string;
    testId?: string;
    restrictCroppingToImage?: boolean;
    enableFreeCropping?: boolean;
    lang?: string;
    crossOrigin?: "" | "anonymous" | "use-credentials";
}
export declare const CropModalV2: ({ image, onAdd, onClose, ratio, title, testId, restrictCroppingToImage, enableFreeCropping, lang, crossOrigin, }: CropModalPropsV2) => JSX.Element;
export declare const Loader: () => JSX.Element;
