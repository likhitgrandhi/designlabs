import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgToddleColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#F75961", d: "M29.464 16.1c0-6.617-17.63-17.21-22.918-13.23-5.287 3.976-5.712 23.123 0 26.464 5.712 3.337 22.918-6.621 22.918-13.234z" }),
        React.createElement("path", { fill: "#fff", d: "M15.88 21.36c-2.152 0-2.628-1.321-2.628-2.88v-3.794h-.658c-.78 0-.915-.541-.915-.812 0-.27.136-.812.915-.812h.663v-1.405c0-.933.662-1.1.998-1.1.341 0 1 .167 1 1.1v1.4h1.268c.78 0 .915.542.915.812 0 .271-.135.812-.915.812h-1.269v3.78c0 .798.27 1.218.78 1.218.083 0 .205-.018.321-.032.136-.02.168-.02.238-.02.509 0 .78.374.78.762 0 .322-.187.592-.49.746-.276.14-.63.224-1.004.224z" })));
});
const MemoForwardRef = React.memo(SvgToddleColored);
MemoForwardRef.displayName = "Toddle";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ToddleColored.js.map