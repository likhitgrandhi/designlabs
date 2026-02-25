import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHeadOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M15.544 2c-4.87 0-8.16 2.302-10.313 5.769-1.209 1.948-1.461 4.383-1.043 6.666.388 2.115 1.367 4.192 2.827 5.763l-.804 5.835a1.964 1.964 0 001.572 2.197l8.245 1.593a1.963 1.963 0 002.228-1.287l.49-1.425h2.377a3.89 3.89 0 003.889-3.888V21.06l.423-.136a2.926 2.926 0 001.87-3.739l-1.297-3.763c-.003-1.056-.057-3.056-1.073-5.509C23.742 5.031 20.365 2 15.544 2zm7.468 21.223a1.89 1.89 0 01-1.89 1.888h-3.088l-.157.012c-.36.057-.667.31-.788.662l-.713 2.067-8.179-1.58.866-6.284a1 1 0 00-.296-.855C7.441 17.85 6.508 16 6.155 14.074c-.354-1.93-.107-3.829.776-5.25C8.763 5.87 11.448 4 15.543 4c3.944 0 6.633 2.478 7.544 4.679.92 2.223.92 3.99.92 4.914 0 .11.018.221.054.326l1.352 3.919a.927.927 0 01-.592 1.183l-1.117.36a1 1 0 00-.693.952v2.89z" }),
        React.createElement("path", { d: "M20 13a1 1 0 11-2 0 1 1 0 012 0z" })));
});
const MemoForwardRef = React.memo(SvgHeadOutlined);
MemoForwardRef.displayName = "Head";
export default withSystemIcon(MemoForwardRef, "SvgHeadOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HeadOutlined.js.map