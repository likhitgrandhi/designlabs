import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAddRowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M10.938 23.438c0-8.63 6.995-15.625 15.624-15.625h50c8.63 0 15.626 6.995 15.626 15.625v50c0 8.629-6.996 15.624-15.626 15.624H54.689a3.125 3.125 0 110-6.25h21.874a9.375 9.375 0 009.376-9.374v-9.376h-31.25a3.125 3.125 0 110-6.25h31.25v-18.75h-68.75v6.25a3.125 3.125 0 11-6.25 0V23.439zm6.25 9.375h68.75v-9.376a9.375 9.375 0 00-9.376-9.375h-50a9.375 9.375 0 00-9.375 9.376v9.375z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M26.563 54.688a3.125 3.125 0 00-3.125 3.124v12.5h-12.5a3.125 3.125 0 100 6.25h12.5v12.5a3.125 3.125 0 106.25 0v-12.5h12.5a3.125 3.125 0 100-6.25h-12.5v-12.5c0-1.725-1.4-3.124-3.125-3.124z" })));
});
const MemoForwardRef = React.memo(SvgAddRowOutlined);
MemoForwardRef.displayName = "AddRow";
export default withSystemIcon(MemoForwardRef, "SvgAddRowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AddRowOutlined.js.map