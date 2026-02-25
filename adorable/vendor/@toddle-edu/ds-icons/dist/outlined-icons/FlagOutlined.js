import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFlagOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M5 28V5a1 1 0 012 0v23a1 1 0 11-2 0z" }),
        React.createElement("path", { d: "M26.382 17l-2.664-5.33-.07-.161a1.5 1.5 0 010-1.018l.07-.162L26.382 5H7v12h19.382zm.81-14a1.5 1.5 0 011.34 2.17L25.617 11l2.915 5.83a1.5 1.5 0 01-1.34 2.17H6a1 1 0 01-1-1V4a1 1 0 011-1h21.191z" })));
});
const MemoForwardRef = React.memo(SvgFlagOutlined);
MemoForwardRef.displayName = "Flag";
export default withSystemIcon(MemoForwardRef, "SvgFlagOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FlagOutlined.js.map