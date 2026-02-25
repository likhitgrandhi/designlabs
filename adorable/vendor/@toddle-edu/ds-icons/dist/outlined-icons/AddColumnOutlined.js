import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAddColumnOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M73.438 45.313c1.725 0 3.124-1.4 3.124-3.126v-12.5h12.5a3.125 3.125 0 100-6.25h-12.5v-12.5a3.125 3.125 0 10-6.25 0v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5c0 1.726 1.4 3.126 3.126 3.126z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M89.063 76.563c0 8.629-6.996 15.624-15.626 15.624h-50c-8.629 0-15.625-6.995-15.625-15.624v-50c0-8.63 6.996-15.625 15.625-15.625h21.875a3.125 3.125 0 110 6.25h-6.25v68.75h18.75v-31.25a3.125 3.125 0 116.25 0v31.25h9.376a9.375 9.375 0 009.374-9.376V54.689a3.125 3.125 0 116.25 0v21.874zm-56.25 9.374v-68.75h-9.376a9.375 9.375 0 00-9.375 9.375v50a9.375 9.375 0 009.376 9.376h9.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAddColumnOutlined);
MemoForwardRef.displayName = "AddColumn";
export default withSystemIcon(MemoForwardRef, "SvgAddColumnOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AddColumnOutlined.js.map