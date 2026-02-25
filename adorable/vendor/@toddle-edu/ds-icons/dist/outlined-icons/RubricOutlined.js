import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgRubricOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M21.875 9.375c-6.904 0-12.5 5.596-12.5 12.5v56.25c0 6.904 5.596 12.5 12.5 12.5h56.25c6.904 0 12.5-5.596 12.5-12.5v-56.25c0-6.904-5.596-12.5-12.5-12.5h-56.25zm62.5 37.5v-25a6.25 6.25 0 00-6.25-6.25h-25v31.25h31.25zm-37.5 0v-31.25h-25a6.25 6.25 0 00-6.25 6.25v25h31.25zm37.5 6.25h-31.25v31.25h25a6.25 6.25 0 006.25-6.25v-25zm-37.5 31.25v-31.25h-31.25v25a6.25 6.25 0 006.25 6.25h25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgRubricOutlined);
MemoForwardRef.displayName = "Rubric";
export default withSystemIcon(MemoForwardRef, "SvgRubricOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=RubricOutlined.js.map