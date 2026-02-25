import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgGroupThreeFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M20 10a4 4 0 11-8 0 4 4 0 018 0zm8 1.5a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0zM16 16c-2.973 0-5.513 2.383-6.528 5.745C8.946 23.49 10.478 25 12.301 25h7.4c1.822 0 3.354-1.51 2.828-3.255C21.514 18.383 18.974 16 16 16zm7.198 8.838c-.063.09-.13.179-.2.263h4.569c1.615 0 2.985-1.92 2.21-3.882-.994-2.51-2.92-4.214-5.135-4.214-.957 0-1.86.318-2.657.881a9.142 9.142 0 011.602 2.457 4.576 4.576 0 01-.389 4.495zM7.501 15a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm1.524 9.816c.069.099.141.194.217.285H4.434c-1.616 0-2.986-1.92-2.21-3.882.993-2.511 2.92-4.214 5.134-4.214 1.006 0 1.953.351 2.78.97a9.18 9.18 0 00-1.502 2.346 4.576 4.576 0 00.389 4.495z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGroupThreeFilled);
MemoForwardRef.displayName = "GroupThree";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=GroupThreeFilled.js.map