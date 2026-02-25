/// <reference types="react" />
export interface SliderSubmenuContextInterface {
    setSliderSubemenuHeader: Function;
    rootNodeKey: string;
    setRootNodeKey: (key: string) => void;
    onBackClickCallback: (key: string) => void;
}
declare const SliderSubmenuContext: import("react").Context<SliderSubmenuContextInterface>;
export declare const useSliderSubmenuContext: () => SliderSubmenuContextInterface;
export default SliderSubmenuContext;
