import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgOpenBookTextOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M59.375 37.5c0-1.726 1.4-3.125 3.125-3.125h15.625a3.125 3.125 0 110 6.25H62.5a3.125 3.125 0 01-3.125-3.125zM62.5 50a3.125 3.125 0 100 6.25h15.625a3.125 3.125 0 100-6.25H62.5zM21.875 34.375a3.125 3.125 0 100 6.25H37.5a3.125 3.125 0 100-6.25H21.875zM18.75 53.125c0-1.726 1.4-3.125 3.125-3.125H37.5a3.125 3.125 0 110 6.25H21.875a3.125 3.125 0 01-3.125-3.125z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M84.375 12.5a9.375 9.375 0 019.375 9.375v43.75A9.375 9.375 0 0184.375 75H62.5a9.375 9.375 0 00-9.375 9.375 3.125 3.125 0 11-6.25 0A9.375 9.375 0 0037.5 75H15.625a9.375 9.375 0 01-9.375-9.375v-43.75a9.375 9.375 0 019.375-9.375H37.5c5.111 0 9.65 2.454 12.5 6.249A15.601 15.601 0 0162.5 12.5h21.875zm-31.25 15.625v43.749A15.555 15.555 0 0162.5 68.75h21.875c1.726 0 3.125-1.4 3.125-3.125v-43.75c0-1.726-1.399-3.125-3.125-3.125H62.5a9.375 9.375 0 00-9.375 9.375zm-6.25 0v43.749A15.556 15.556 0 0037.5 68.75H15.625a3.125 3.125 0 01-3.125-3.125v-43.75c0-1.726 1.4-3.125 3.125-3.125H37.5a9.375 9.375 0 019.375 9.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgOpenBookTextOutlined);
MemoForwardRef.displayName = "OpenBookText";
export default withSystemIcon(MemoForwardRef, "SvgOpenBookTextOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=OpenBookTextOutlined.js.map