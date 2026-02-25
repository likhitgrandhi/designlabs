import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPencilLineOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 68.75c0-.829.33-1.624.915-2.21l53.662-53.66c6.101-6.103 15.995-6.103 22.097 0l1.072 1.071c6.102 6.102 6.102 15.996 0 22.098L33.46 89.709a3.125 3.125 0 01-2.21.916H12.5A3.125 3.125 0 019.375 87.5V68.75zm6.25 1.294v14.331h14.33l43.75-43.75-14.33-14.33-43.75 43.75zm48.17-48.17l14.33 14.332 4.576-4.577a9.375 9.375 0 000-13.258l-1.072-1.072a9.375 9.375 0 00-13.258 0l-4.576 4.576z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M50 87.5c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25A3.125 3.125 0 0150 87.5z" })));
});
const MemoForwardRef = React.memo(SvgPencilLineOutlined);
MemoForwardRef.displayName = "PencilLine";
export default withSystemIcon(MemoForwardRef, "SvgPencilLineOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PencilLineOutlined.js.map