import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgMailColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FFAB00", stroke: "#FFAB00", strokeLinecap: "round", strokeLinejoin: "round", d: "M1.7 5l12.21 11.272a3.08 3.08 0 004.178 0L30.3 5v20.9a1.1 1.1 0 01-1.1 1.1H2.8a1.1 1.1 0 01-1.1-1.1V5z" }),
        React.createElement("path", { fill: "#FFBD33", stroke: "#FFBD33", strokeLinecap: "round", strokeLinejoin: "round", d: "M13.91 15.728L1.7 27h28.6L18.09 15.728a3.08 3.08 0 00-4.18 0z" }),
        React.createElement("path", { fill: "#FFDF99", stroke: "#FFDF99", strokeLinecap: "round", strokeLinejoin: "round", d: "M13.91 16.271L1.7 5h28.6L18.09 16.27a3.08 3.08 0 01-4.18 0z" })));
});
const MemoForwardRef = React.memo(SvgMailColored);
MemoForwardRef.displayName = "Mail";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MailColored.js.map