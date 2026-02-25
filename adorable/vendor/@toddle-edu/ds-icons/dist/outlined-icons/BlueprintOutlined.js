import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBlueprintOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M4.2 6.208V7.2a1 1 0 01-2 0v-.992A4.008 4.008 0 016.208 2.2H7.2a1 1 0 110 2h-.992A2.008 2.008 0 004.2 6.208zM4.2 20.192V19.2a1 1 0 10-2 0v.992A4.008 4.008 0 006.208 24.2H7.2a1 1 0 100-2h-.992A2.008 2.008 0 014.2 20.192zM22.2 6.208V7.2a1 1 0 102 0v-.992A4.008 4.008 0 0020.192 2.2H19.2a1 1 0 100 2h.992c1.109 0 2.008.9 2.008 2.008zM4.2 11.2v4a1 1 0 11-2 0v-4a1 1 0 112 0zM11.2 4.2a1 1 0 110-2h4a1 1 0 110 2h-4z" }),
        React.createElement("path", { d: "M27 10a1 1 0 00-1-1H10a1 1 0 00-1 1v16a1 1 0 001 1h16a1 1 0 001-1V10zm2 16a3 3 0 01-3 3H10a3 3 0 01-3-3V10a3 3 0 013-3h16a3 3 0 013 3v16z" })));
});
const MemoForwardRef = React.memo(SvgBlueprintOutlined);
MemoForwardRef.displayName = "Blueprint";
export default withSystemIcon(MemoForwardRef, "SvgBlueprintOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BlueprintOutlined.js.map