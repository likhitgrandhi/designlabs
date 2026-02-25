import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgImageSquareColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#2EAA8B", fillRule: "evenodd", d: "M3 8a5 5 0 015-5h16a5 5 0 015 5v16a5 5 0 01-5 5H8a5 5 0 01-5-5V8zm2 12.414V24a3 3 0 003 3h15.586L13.12 16.535a3 3 0 00-4.242 0L5 20.415zm20.808 5.98L14.536 15.121a5 5 0 00-7.072 0L5 17.586V8a3 3 0 013-3h16a3 3 0 013 3v16c0 .978-.468 1.846-1.192 2.394zM17 11.5a3.5 3.5 0 117 0 3.5 3.5 0 01-7 0zm3.5-1.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgImageSquareColored);
MemoForwardRef.displayName = "ImageSquare";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ImageSquareColored.js.map