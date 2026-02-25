import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUnitLibraryOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 8a3 3 0 00-3-3H8a3 3 0 00-3 3v16a3 3 0 003 3h16a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5h16a5 5 0 015 5v16z" }),
        React.createElement("path", { d: "M12.063 17v-5a.937.937 0 111.874 0v5a2.062 2.062 0 104.126 0v-5a.937.937 0 111.875 0v5a3.938 3.938 0 01-7.875 0z" })));
});
const MemoForwardRef = React.memo(SvgUnitLibraryOutlined);
MemoForwardRef.displayName = "UnitLibrary";
export default withSystemIcon(MemoForwardRef, "SvgUnitLibraryOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UnitLibraryOutlined.js.map