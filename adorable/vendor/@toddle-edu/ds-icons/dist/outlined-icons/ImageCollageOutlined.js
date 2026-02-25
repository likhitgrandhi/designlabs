import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgImageCollageOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zM25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h21.875v-68.75H25zm28.125 0v31.25h31.25V25A9.375 9.375 0 0075 15.625H53.125zm0 37.5v31.25H75A9.375 9.375 0 0084.375 75V53.125h-31.25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgImageCollageOutlined);
MemoForwardRef.displayName = "ImageCollage";
export default withSystemIcon(MemoForwardRef, "SvgImageCollageOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ImageCollageOutlined.js.map