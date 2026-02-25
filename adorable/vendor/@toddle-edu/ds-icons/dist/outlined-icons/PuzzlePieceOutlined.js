import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPuzzlePieceOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M13.586 2.5a2 2 0 012.828 0l3.992 3.991.706-.907a3.861 3.861 0 115.19 5.583l-.677.45 3.3 2.97a2 2 0 01.15 2.825l-3.561 3.957a1.332 1.332 0 01-2.056-.093l-.932-1.24a1.64 1.64 0 10-2.181 2.375l.894.559a1.29 1.29 0 01.28 1.95l-3.103 3.492a2 2 0 01-2.833.158l-3.454-3.108-.755.972a4.16 4.16 0 11-6.225-5.497L6.086 20 2.96 16.874a2 2 0 01-.081-2.743l3.123-3.514a1.356 1.356 0 011.864-.154l.108.097 1.612 1.612a1.83 1.83 0 102.416-2.737l-1.799-1.399a1.355 1.355 0 01-.126-2.027L13.586 2.5zm-1.578 4.405l1.222.951a3.828 3.828 0 11-5.058 5.73l-1.129-1.129-2.669 3.003L7.914 19a1.414 1.414 0 010 2l-1.351 1.352a2.16 2.16 0 103.233 2.854l1.146-1.474.098-.114a1.408 1.408 0 011.837-.163l.118.095 3.926 3.534 2.544-2.864-.18-.113a3.641 3.641 0 114.842-5.271l.442.59 3.019-3.352-3.855-3.469a1.421 1.421 0 01.164-2.238l1.296-.864a1.86 1.86 0 10-2.503-2.69l-1.097 1.412a1.437 1.437 0 01-2.15.133L15 3.914l-2.992 2.991z" })));
});
const MemoForwardRef = React.memo(SvgPuzzlePieceOutlined);
MemoForwardRef.displayName = "PuzzlePiece";
export default withSystemIcon(MemoForwardRef, "SvgPuzzlePieceOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PuzzlePieceOutlined.js.map