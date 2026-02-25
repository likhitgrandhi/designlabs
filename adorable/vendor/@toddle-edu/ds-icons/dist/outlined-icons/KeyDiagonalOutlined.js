import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgKeyDiagonalOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 11.36C27 7.888 24.05 5 20.32 5c-3.73 0-6.68 2.888-6.68 6.36 0 .713.123 1.397.35 2.036a1 1 0 01-.25 1.056L5 22.827V26h3.398l1.356-1.3-.686-.658a1 1 0 010-1.444l2.4-2.3.075-.066a1 1 0 011.309.066l.748.717 3.555-3.407.105-.088a1 1 0 01.896-.141l.257.078a6.99 6.99 0 001.907.263c3.73 0 6.68-2.887 6.68-6.36zm2 0c0 4.657-3.927 8.36-8.68 8.36a9.007 9.007 0 01-2.196-.272l-3.832 3.674a1 1 0 01-1.384 0l-.749-.718-.954.915.687.659a1.002 1.002 0 010 1.444l-2.4 2.3A1.001 1.001 0 018.8 28H4a1 1 0 01-1-1v-4.6c0-.272.11-.534.308-.722l8.602-8.244a8.085 8.085 0 01-.27-2.074c0-4.656 3.927-8.36 8.68-8.36S29 6.704 29 11.36z" }),
        React.createElement("path", { d: "M24 9.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" })));
});
const MemoForwardRef = React.memo(SvgKeyDiagonalOutlined);
MemoForwardRef.displayName = "KeyDiagonal";
export default withSystemIcon(MemoForwardRef, "SvgKeyDiagonalOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=KeyDiagonalOutlined.js.map