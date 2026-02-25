import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPencilOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M10.29 66.54a3.125 3.125 0 00-.915 2.21V87.5a3.125 3.125 0 003.125 3.125h18.75c.829 0 1.624-.33 2.21-.915l53.66-53.661c6.103-6.102 6.103-15.996 0-22.098l-1.072-1.072c-6.101-6.102-15.995-6.102-22.096 0L10.29 66.54zm5.335 17.835v-14.33l43.75-43.75 14.33 14.33-43.75 43.75h-14.33zm62.5-48.17l4.576-4.576a9.375 9.375 0 000-13.258l-1.072-1.072a9.375 9.375 0 00-13.258 0l-4.576 4.576 14.33 14.33z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPencilOutlined);
MemoForwardRef.displayName = "Pencil";
export default withSystemIcon(MemoForwardRef, "SvgPencilOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PencilOutlined.js.map