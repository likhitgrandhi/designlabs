import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSchoolOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M48.378 6.704a3.125 3.125 0 013.064-.102l15.625 8.125a3.125 3.125 0 010 5.546l-13.942 7.25v4.624l19.27 13.838A6.25 6.25 0 0175 51.062v5.33l12.684 7.914a6.25 6.25 0 012.941 5.303V87.5a6.25 6.25 0 01-6.25 6.25h-68.75a6.25 6.25 0 01-6.25-6.25V69.609a6.25 6.25 0 012.941-5.303L25 56.392v-5.33a6.25 6.25 0 012.605-5.077l19.27-13.838V9.375c0-1.092.57-2.105 1.503-2.671zM50 37.597L31.25 51.062V87.5h9.375V74.125a9.375 9.375 0 1118.75 0V87.5h9.375V51.062L50 37.597zM75 87.5h9.375V69.609L75 63.759V87.5zm-21.875 0V74.125a3.125 3.125 0 10-6.25 0V87.5h6.25zM25 87.5V63.758l-9.375 5.85V87.5H25zm28.125-67.022l5.726-2.978-5.726-2.978v5.956z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSchoolOutlined);
MemoForwardRef.displayName = "School";
export default withSystemIcon(MemoForwardRef, "SvgSchoolOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SchoolOutlined.js.map