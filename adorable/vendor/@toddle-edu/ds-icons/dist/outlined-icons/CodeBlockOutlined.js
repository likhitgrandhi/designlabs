import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCodeBlockOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M2 25v-9.04a1 1 0 012 0V25a1 1 0 001 1h22a1 1 0 001-1V6a1 1 0 00-1-1h-3.2a1 1 0 010-2H27a3 3 0 013 3v19a3 3 0 01-3 3H5a3 3 0 01-3-3z" }),
        React.createElement("path", { d: "M7.36 4.231a1.001 1.001 0 011.28 1.537L4.563 9.166l4.079 3.4A1 1 0 017.359 14.1l-5-4.167a1 1 0 010-1.536l5-4.167zM17.231 4.36a1.001 1.001 0 011.41-.129l5 4.167a1 1 0 010 1.536l-5 4.167a1 1 0 01-1.282-1.536l4.078-3.4-4.078-3.397a1.001 1.001 0 01-.128-1.409zM13.018 3.812a1 1 0 011.964.375l-2 10.5a1 1 0 01-1.964-.375l2-10.5z" })));
});
const MemoForwardRef = React.memo(SvgCodeBlockOutlined);
MemoForwardRef.displayName = "CodeBlock";
export default withSystemIcon(MemoForwardRef, "SvgCodeBlockOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CodeBlockOutlined.js.map