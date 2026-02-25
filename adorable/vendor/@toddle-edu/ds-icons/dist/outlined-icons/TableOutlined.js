import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTableOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M25 9.375C16.37 9.375 9.375 16.371 9.375 25v50c0 8.63 6.996 15.625 15.625 15.625h50c8.63 0 15.625-6.996 15.625-15.625V25c0-8.63-6.996-15.625-15.625-15.625H25zm59.375 50v-18.75h-31.25v18.75h31.25zm-31.25 6.25h31.25V75A9.375 9.375 0 0175 84.375H53.125v-18.75zm-6.25-6.25v-18.75h-31.25v18.75h31.25zm-31.25 6.25h31.25v18.75H25A9.375 9.375 0 0115.625 75v-9.375zm0-31.25h31.25v-18.75H25A9.375 9.375 0 0015.625 25v9.375zm37.5 0h31.25V25A9.375 9.375 0 0075 15.625H53.125v18.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTableOutlined);
MemoForwardRef.displayName = "Table";
export default withSystemIcon(MemoForwardRef, "SvgTableOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TableOutlined.js.map