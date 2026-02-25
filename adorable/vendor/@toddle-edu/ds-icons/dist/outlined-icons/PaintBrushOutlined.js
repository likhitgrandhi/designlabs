import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPaintBrushOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M24.101 3.278a3.254 3.254 0 014.948 4.1L22.61 18.244a6 6 0 01-2.478 2.308l-1.685.843-.895-1.79 1.685-.841a4.001 4.001 0 001.652-1.54l6.44-10.866a1.253 1.253 0 00-1.906-1.579l-9.426 8.296a4 4 0 00-1.304 2.345l-.207 1.244-1.973-.328.207-1.245a6.001 6.001 0 011.956-3.518L24.1 3.278z" }),
        React.createElement("path", { d: "M12.117 16.005a3.83 3.83 0 012.72-.113 5.373 5.373 0 013.332 3.21l.46 1.231c.268.714.323 1.49.158 2.235l-.102.455a7.036 7.036 0 01-4.397 5.062 12.525 12.525 0 01-10.396-.732l-.15-.082a1.567 1.567 0 01-.27-2.565l1.398-1.197c.898-.77 1.666-1.68 2.274-2.695l.725-1.207a8.654 8.654 0 014.012-3.5l.236-.102zm2.087 1.784a1.83 1.83 0 00-1.299.054l-.237.101a6.655 6.655 0 00-3.084 2.693l-.724 1.207a13.01 13.01 0 01-2.688 3.183l-.912.78a10.523 10.523 0 008.325.406 5.038 5.038 0 003.148-3.624l.102-.455a1.935 1.935 0 00-.077-1.099l-.462-1.23a3.374 3.374 0 00-2.092-2.016z" })));
});
const MemoForwardRef = React.memo(SvgPaintBrushOutlined);
MemoForwardRef.displayName = "PaintBrush";
export default withSystemIcon(MemoForwardRef, "SvgPaintBrushOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PaintBrushOutlined.js.map