import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowRightPaneOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M71.875 34.375c1.726 0 3.125 1.4 3.125 3.125v6.25a3.125 3.125 0 11-6.25 0V37.5c0-1.726 1.4-3.125 3.125-3.125zM75 56.25a3.125 3.125 0 10-6.25 0v6.25a3.125 3.125 0 106.25 0v-6.25zM44.665 35.29a3.125 3.125 0 014.42 0l12.5 12.5a3.125 3.125 0 010 4.42l-12.5 12.5a3.125 3.125 0 11-4.42-4.42l7.166-7.165H21.875a3.125 3.125 0 110-6.25h29.956l-7.166-7.165a3.125 3.125 0 010-4.42z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M21.875 12.5c-8.63 0-15.625 6.996-15.625 15.625v43.75c0 8.63 6.996 15.625 15.625 15.625h56.25c8.63 0 15.625-6.996 15.625-15.625v-43.75c0-8.63-6.996-15.625-15.625-15.625h-56.25zM12.5 28.125a9.375 9.375 0 019.375-9.375H68.75V25A3.125 3.125 0 1075 25v-6.25h3.125a9.375 9.375 0 019.375 9.375v43.75a9.375 9.375 0 01-9.375 9.375H75V75a3.125 3.125 0 10-6.25 0v6.25H21.875a9.375 9.375 0 01-9.375-9.375v-43.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgArrowRightPaneOutlined);
MemoForwardRef.displayName = "ArrowRightPane";
export default withSystemIcon(MemoForwardRef, "SvgArrowRightPaneOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowRightPaneOutlined.js.map