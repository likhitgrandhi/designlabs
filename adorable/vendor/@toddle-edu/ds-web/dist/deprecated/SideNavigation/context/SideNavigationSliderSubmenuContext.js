import { useContext, createContext } from "react";
import { noop } from "../../../Utils/commonHelpers";
const SliderSubmenuContext = createContext({
    setSliderSubemenuHeader: noop,
    rootNodeKey: "",
    setRootNodeKey: noop,
    onBackClickCallback: noop,
});
export const useSliderSubmenuContext = () => {
    const sliderSubmenuContext = useContext(SliderSubmenuContext);
    if (sliderSubmenuContext === undefined) {
        throw new Error("useSliderSubmenuContext must be used within a SliderSubmenuContext.Provider");
    }
    return sliderSubmenuContext;
};
export default SliderSubmenuContext;
//# sourceMappingURL=SideNavigationSliderSubmenuContext.js.map