import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgReloadArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M81.25 6.25c1.726 0 3.125 1.4 3.125 3.125v18.75c0 1.726-1.4 3.125-3.125 3.125H62.5a3.125 3.125 0 110-6.25h11.094c-13.47-12.728-34.711-12.497-47.9.692-7.441 7.441-10.76 17.44-9.95 27.173a3.125 3.125 0 01-6.229.518c-.954-11.487 2.964-23.315 11.759-32.11C36.94 5.607 62.218 5.41 78.125 20.684V9.375c0-1.726 1.4-3.125 3.125-3.125zM90.484 46.615a3.125 3.125 0 10-6.228.518c.81 9.733-2.508 19.732-9.95 27.173-13.188 13.19-34.428 13.42-47.9.694H37.5a3.125 3.125 0 100-6.25H18.75a3.125 3.125 0 00-3.125 3.125v18.75a3.125 3.125 0 106.25 0v-11.31c15.907 15.273 41.185 15.077 56.851-.59 8.795-8.794 12.714-20.623 11.758-32.11z" })));
});
const MemoForwardRef = React.memo(SvgReloadArrowOutlined);
MemoForwardRef.displayName = "ReloadArrow";
export default withSystemIcon(MemoForwardRef, "SvgReloadArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ReloadArrowOutlined.js.map