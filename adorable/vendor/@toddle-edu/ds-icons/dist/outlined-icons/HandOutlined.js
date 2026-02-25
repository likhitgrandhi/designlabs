import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHandOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M25 17v-7a1 1 0 10-2 0v6a1 1 0 11-2 0v-6a3 3 0 116 0v7a1 1 0 11-2 0z" }),
        React.createElement("path", { d: "M5 19a1 1 0 112 0 9 9 0 009 9h.435A8.566 8.566 0 0025 19.434v-3.922a1 1 0 112 0v3.922C27 25.27 22.27 30 16.435 30H16C9.925 30 5 25.075 5 19z" }),
        React.createElement("path", { d: "M17 16V5a1 1 0 10-2 0v11a1 1 0 11-2 0V5a3 3 0 116 0v11a1 1 0 11-2 0z" }),
        React.createElement("path", { d: "M13 16V7a1 1 0 10-2 0v11a1 1 0 11-2 0V7a3 3 0 116 0v9a1 1 0 11-2 0z" }),
        React.createElement("path", { d: "M9 18v-4a1 1 0 10-2 0v5a1 1 0 01-2 0v-5a3 3 0 116 0v4a1 1 0 11-2 0zM21 16V7a1 1 0 10-2 0v9a1 1 0 11-2 0V7a3 3 0 016 0v9a1 1 0 11-2 0z" })));
});
const MemoForwardRef = React.memo(SvgHandOutlined);
MemoForwardRef.displayName = "Hand";
export default withSystemIcon(MemoForwardRef, "SvgHandOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HandOutlined.js.map