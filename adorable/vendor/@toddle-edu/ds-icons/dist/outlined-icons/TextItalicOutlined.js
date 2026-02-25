import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextItalicOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M58.173 12.5a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zM55.755 41.434a3.125 3.125 0 00-6.037-1.618l-11.723 43.75a3.125 3.125 0 006.037 1.618l11.723-43.75z" })));
});
const MemoForwardRef = React.memo(SvgTextItalicOutlined);
MemoForwardRef.displayName = "TextItalic";
export default withSystemIcon(MemoForwardRef, "SvgTextItalicOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextItalicOutlined.js.map