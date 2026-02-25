import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCommunityOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M17.96 37.525A34.475 34.475 0 0137.525 17.96C37.932 11.424 43.362 6.25 50 6.25s12.068 5.174 12.475 11.71A34.475 34.475 0 0182.04 37.525c6.536.407 11.71 5.837 11.71 12.475s-5.174 12.068-11.71 12.475A34.475 34.475 0 0162.475 82.04C62.068 88.576 56.638 93.75 50 93.75s-12.068-5.174-12.475-11.71A34.475 34.475 0 0117.96 62.475C11.424 62.068 6.25 56.638 6.25 50s5.174-12.068 11.71-12.475zM50 25a6.25 6.25 0 100-12.5A6.25 6.25 0 0050 25zm0 6.25a12.5 12.5 0 0011.246-7.037 28.24 28.24 0 0114.541 14.54A12.5 12.5 0 0068.75 50a12.5 12.5 0 007.037 11.246 28.238 28.238 0 01-14.54 14.541A12.5 12.5 0 0050 68.75a12.5 12.5 0 00-11.246 7.037 28.238 28.238 0 01-14.541-14.54A12.5 12.5 0 0031.25 50a12.5 12.5 0 00-7.037-11.246 28.24 28.24 0 0114.54-14.541A12.5 12.5 0 0050 31.25zM87.5 50A6.25 6.25 0 1175 50a6.25 6.25 0 0112.5 0zM50 87.5A6.25 6.25 0 1050 75a6.25 6.25 0 000 12.5zM25 50a6.25 6.25 0 11-12.5 0A6.25 6.25 0 0125 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCommunityOutlined);
MemoForwardRef.displayName = "Community";
export default withSystemIcon(MemoForwardRef, "SvgCommunityOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CommunityOutlined.js.map