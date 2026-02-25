import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgInformationFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.838 6.25 50 6.25S93.75 25.837 93.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zm48.438-17.188a4.688 4.688 0 10-9.376 0 4.688 4.688 0 009.376 0zm4.687 35.938c0 1.726-1.4 3.125-3.125 3.125H50a3.125 3.125 0 01-3.125-3.125V50H43.75a3.125 3.125 0 110-6.25H50c1.726 0 3.125 1.4 3.125 3.125v18.75h3.125c1.726 0 3.125 1.4 3.125 3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgInformationFilled);
MemoForwardRef.displayName = "Information";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=InformationFilled.js.map