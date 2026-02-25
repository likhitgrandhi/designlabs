import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgMicrosoftFormsBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#37C6D0", d: "M10 6a2 2 0 012-2h15a2 2 0 012 2v11H10V6z" }),
        React.createElement("path", { fill: "#036C70", d: "M29 26a2 2 0 01-2 2H12a2 2 0 01-2-2V16h19v10z" }),
        React.createElement("path", { fill: "#038387", d: "M3 11a2 2 0 012-2h9a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V11z" }),
        React.createElement("path", { fill: "#1A9BA1", d: "M25.077 19h-4.154a.923.923 0 00-.923.923v4.154c0 .51.413.923.923.923h4.154c.51 0 .923-.413.923-.923v-4.154a.923.923 0 00-.923-.923zM23 14a4 4 0 100-8 4 4 0 000 8z" }),
        React.createElement("path", { fill: "#036C70", d: "M23 12.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" }),
        React.createElement("path", { fill: "#fff", d: "M12 13.328H8.56v2.062h3.22v1.322H8.56v3.459H7V12h5v1.328z" })));
});
const MemoForwardRef = React.memo(SvgMicrosoftFormsBrand);
MemoForwardRef.displayName = "MicrosoftForms";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=MicrosoftFormsBrand.js.map