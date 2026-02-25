import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEraserOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M17.764 4.351a5 5 0 017.24 0l3.091 3.244a5 5 0 01.167 6.713l-.167.185L15.161 28.07a3 3 0 01-2.172.93H8.241c-.82 0-1.606-.336-2.172-.93l-3.48-3.653a3 3 0 010-4.138L17.765 4.35zM4.038 21.659a1 1 0 000 1.379l3.48 3.652c.188.198.45.31.723.31h4.748a1 1 0 00.724-.31l5.64-5.922-7.409-7.41-7.906 8.3zm19.518-15.93a3 3 0 00-4.343 0l-5.89 6.182 7.41 7.409 5.914-6.207.195-.225a3 3 0 00-.195-3.913l-3.09-3.245z" })));
});
const MemoForwardRef = React.memo(SvgEraserOutlined);
MemoForwardRef.displayName = "Eraser";
export default withSystemIcon(MemoForwardRef, "SvgEraserOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EraserOutlined.js.map