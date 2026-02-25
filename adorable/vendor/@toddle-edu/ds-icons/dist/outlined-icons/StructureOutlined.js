import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgStructureOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M5 5v6h6V5H5zm8 6a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h6a2 2 0 012 2v6zM21 5v6h6V5h-6zm8 6a2 2 0 01-2 2h-6a2 2 0 01-2-2V5a2 2 0 012-2h6a2 2 0 012 2v6zM21 21v6h6v-6h-6zm8 6a2 2 0 01-2 2h-6a2 2 0 01-2-2v-6a2 2 0 012-2h6a2 2 0 012 2v6zM5 21v6h6v-6H5zm8 6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2h6a2 2 0 012 2v6zM9 14v4H7v-4h2zM25 14v4h-2v-4h2zM18 26h-4v-2h4v2zM18 9h-4V7h4v2z" })));
});
const MemoForwardRef = React.memo(SvgStructureOutlined);
MemoForwardRef.displayName = "Structure";
export default withSystemIcon(MemoForwardRef, "SvgStructureOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=StructureOutlined.js.map