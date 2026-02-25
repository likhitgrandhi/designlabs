import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgAudioColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#6464DC", fillRule: "evenodd", d: "M19.5 5.414c0-1.782-2.154-2.674-3.414-1.414l-6 6H4.5a3 3 0 00-3 3v6a3 3 0 003 3h5.586l6 6c1.26 1.26 3.414.368 3.414-1.414V5.414zM9.5 20v-8h-5a1 1 0 00-1 1v6a1 1 0 001 1h5zm2 .586l6 6V5.414l-6 6v9.172z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#6464DC", d: "M22.743 11.757a1 1 0 10-1.415 1.415 4 4 0 010 5.656 1 1 0 001.415 1.415 6 6 0 000-8.486z" }),
        React.createElement("path", { fill: "#6464DC", d: "M25.157 8.929a1 1 0 011.414 0c3.905 3.905 3.905 10.237 0 14.142a1 1 0 01-1.414-1.414 8 8 0 000-11.314 1 1 0 010-1.414z" })));
});
const MemoForwardRef = React.memo(SvgAudioColored);
MemoForwardRef.displayName = "Audio";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=AudioColored.js.map