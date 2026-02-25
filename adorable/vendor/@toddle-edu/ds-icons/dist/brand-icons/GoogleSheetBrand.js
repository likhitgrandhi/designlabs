import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgGoogleSheetBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#27A769", d: "M8 2h11.992a.02.02 0 01.014.006l7.988 7.988a.02.02 0 01.006.014V26a4 4 0 01-4 4H8a4 4 0 01-4-4V6a4 4 0 014-4z" }),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M9 16.5a1.5 1.5 0 011.5-1.5h11a1.5 1.5 0 011.5 1.5v7a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 019 23.5v-7zm1 0v7a.5.5 0 00.5.5h11a.5.5 0 00.5-.5v-7a.5.5 0 00-.5-.5h-11a.5.5 0 00-.5.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#93D3B4", d: "M28 10l-8-8v6a2 2 0 002 2h6z" }),
        React.createElement("path", { fill: "#93D3B4", fillRule: "evenodd", d: "M20 2v6a2 2 0 002 2h6l-8-8zm1 2.414V8a1 1 0 001 1h3.586L21 4.414z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#148852", d: "M22 10l6 6v-6h-6z" }),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M15 24v-8h1v8h-1z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#fff", fillRule: "evenodd", d: "M22 19H10v-1h12v1zM22 22H10v-1h12v1z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGoogleSheetBrand);
MemoForwardRef.displayName = "GoogleSheet";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GoogleSheetBrand.js.map