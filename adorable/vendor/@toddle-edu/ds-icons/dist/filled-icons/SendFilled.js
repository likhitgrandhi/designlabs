import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgSendFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M18.116 9.989c1-.741 2.345-.818 3.422-.195l64.952 37.5a3.125 3.125 0 010 5.412l-64.951 37.5a3.125 3.125 0 01-4.607-3.412l7.813-33.669H56.25a3.125 3.125 0 000-6.25H24.745l-7.813-33.669a3.125 3.125 0 011.184-3.217z" })));
});
const MemoForwardRef = React.memo(SvgSendFilled);
MemoForwardRef.displayName = "Send";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=SendFilled.js.map