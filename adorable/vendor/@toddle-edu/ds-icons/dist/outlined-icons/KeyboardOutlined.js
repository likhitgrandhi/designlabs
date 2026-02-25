import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgKeyboardOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M7 6a3 3 0 00-3 3v14a3 3 0 003 3h18a3 3 0 003-3V9a3 3 0 00-3-3H7zM2 9a5 5 0 015-5h18a5 5 0 015 5v14a5 5 0 01-5 5H7a5 5 0 01-5-5V9zm5 2.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zm6.5 1.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm-4 3.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zm9-3.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm-4 3.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM21 18a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm1-6.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0zM10 21a1 1 0 100 2h12a1 1 0 100-2H10z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgKeyboardOutlined);
MemoForwardRef.displayName = "Keyboard";
export default withSystemIcon(MemoForwardRef, "SvgKeyboardOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=KeyboardOutlined.js.map