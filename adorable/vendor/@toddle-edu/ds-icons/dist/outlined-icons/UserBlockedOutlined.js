import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUserBlockedOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M28 24a4 4 0 00-5.976-3.479l5.453 5.454A3.98 3.98 0 0028 24zm-7-14a5 5 0 10-10 0 5 5 0 0010 0zm-1 14a4 4 0 006.086 3.412l-5.5-5.499A3.981 3.981 0 0020 24zm10 0a6 6 0 11-12 0 6 6 0 0112 0zm-7-14a7 7 0 01-7 7c-4.813 0-8.906 3.091-10.398 7.4-.23.663-.062 1.27.37 1.75.451.5 1.192.85 2.028.85h8a1 1 0 110 2H8c-1.374 0-2.665-.57-3.514-1.512-.867-.962-1.266-2.319-.773-3.743a13.035 13.035 0 018.174-8.082A7 7 0 1123 10z" })));
});
const MemoForwardRef = React.memo(SvgUserBlockedOutlined);
MemoForwardRef.displayName = "UserBlocked";
export default withSystemIcon(MemoForwardRef, "SvgUserBlockedOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UserBlockedOutlined.js.map