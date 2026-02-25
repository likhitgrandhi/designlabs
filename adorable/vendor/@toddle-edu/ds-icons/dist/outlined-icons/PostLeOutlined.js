import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPostLeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M59.375 40.625v6.25h6.25a3.125 3.125 0 110 6.25h-6.25v6.25h9.375a3.125 3.125 0 110 6.25h-9.375a6.25 6.25 0 01-6.25-6.25v-18.75a6.25 6.25 0 016.25-6.25h9.375a3.125 3.125 0 110 6.25h-9.375zM34.375 37.5a3.125 3.125 0 10-6.25 0v21.875a6.25 6.25 0 006.25 6.25h9.375a3.125 3.125 0 100-6.25h-9.375V37.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9.375C16.37 9.375 9.375 16.371 9.375 25v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625V25c0-8.63-6.996-15.625-15.625-15.625H25zM15.625 25A9.375 9.375 0 0125 15.625h50A9.375 9.375 0 0184.375 25v50A9.375 9.375 0 0175 84.375H25A9.375 9.375 0 0115.625 75V25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPostLeOutlined);
MemoForwardRef.displayName = "PostLe";
export default withSystemIcon(MemoForwardRef, "SvgPostLeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PostLeOutlined.js.map