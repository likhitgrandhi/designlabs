import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPenOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M65.625 9.375a3.125 3.125 0 10-6.25 0v9.503l-.134.023-27.185 4.943a9.362 9.362 0 00-7.38 6.828L12.815 75.75c-1.824 6.934 4.503 13.261 11.437 11.436l45.076-11.862a9.363 9.363 0 006.829-7.38l4.943-27.184.01-.06.013-.074h9.503a3.125 3.125 0 100-6.25H79.979a9.36 9.36 0 00-1.472-1.91L67.536 21.491a9.356 9.356 0 00-1.911-1.471V9.375zM60.359 25.05a3.112 3.112 0 012.757.862l10.972 10.971a3.113 3.113 0 01.862 2.758l-4.943 27.185a3.113 3.113 0 01-2.27 2.453L23.499 80.921l22.459-22.46a9.338 9.338 0 004.042.914A9.375 9.375 0 1040.625 50c0 1.447.328 2.818.913 4.042L19.08 76.502l11.642-44.239a3.113 3.113 0 012.453-2.27l27.185-4.943zM53.125 50a3.125 3.125 0 11-6.25 0 3.125 3.125 0 016.25 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPenOutlined);
MemoForwardRef.displayName = "Pen";
export default withSystemIcon(MemoForwardRef, "SvgPenOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PenOutlined.js.map