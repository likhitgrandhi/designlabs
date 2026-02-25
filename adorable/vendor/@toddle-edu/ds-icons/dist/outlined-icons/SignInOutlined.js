import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSignInOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { fillRule: "evenodd", clipRule: "evenodd" },
            React.createElement("path", { d: "M3 5a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm10 0H5v8h8V5zM3 19a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8zm10 0H5v8h8v-8zM17 5a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2h-8a2 2 0 01-2-2V5zm10 0h-8v8h8V5zM22 20a1 1 0 011-1h4a2 2 0 012 2v7a1 1 0 11-2 0v-7h-4a1 1 0 01-1-1z" }),
            React.createElement("path", { d: "M26 17a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1zM18 17a1 1 0 011 1v10a1 1 0 11-2 0V18a1 1 0 011-1z" }),
            React.createElement("path", { d: "M18 25a1 1 0 011-1h4a1 1 0 110 2h-4a1 1 0 01-1-1z" }))));
});
const MemoForwardRef = React.memo(SvgSignInOutlined);
MemoForwardRef.displayName = "SignIn";
export default withSystemIcon(MemoForwardRef, "SvgSignInOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SignInOutlined.js.map