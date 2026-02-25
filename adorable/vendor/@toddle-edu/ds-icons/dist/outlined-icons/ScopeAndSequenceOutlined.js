import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgScopeAndSequenceOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M4.2 7.2a3 3 0 012.846-2.996L7.2 4.2h17.6a3 3 0 013 3v17.6a3 3 0 01-3 3H7.2a3 3 0 01-3-3V7.2zm-2 17.6a5 5 0 005 5h17.6a5 5 0 005-5V7.2a5 5 0 00-5-5H7.2l-.258.007A5 5 0 002.2 7.2v17.6z" }),
        React.createElement("path", { d: "M21.819 15l.101.005a1 1 0 010 1.99l-.102.005H10.183a1 1 0 010-2h11.636zM21.819 10.077l.101.005a1 1 0 010 1.99l-.102.005H10.183a1 1 0 010-2h11.636zM21.819 19.923l.101.005a1 1 0 010 1.99l-.102.005H10.183a1 1 0 010-2h11.636z" })));
});
const MemoForwardRef = React.memo(SvgScopeAndSequenceOutlined);
MemoForwardRef.displayName = "ScopeAndSequence";
export default withSystemIcon(MemoForwardRef, "SvgScopeAndSequenceOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ScopeAndSequenceOutlined.js.map