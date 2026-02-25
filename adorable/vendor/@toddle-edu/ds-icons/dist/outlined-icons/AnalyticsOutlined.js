import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAnalyticsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M28 28a1 1 0 100-2H7a3 3 0 01-3-3V5a1 1 0 10-2 0v18a5 5 0 005 5h21z" }),
        React.createElement("path", { d: "M23 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 11-2 0v-1.586l-7.293 7.293a1 1 0 01-1.414 0l-4.354-4.354-5.299 4.415a1 1 0 11-1.28-1.536l6-5a1 1 0 011.347.06L19 17.587 25.586 11H24a1 1 0 01-1-1z" })));
});
const MemoForwardRef = React.memo(SvgAnalyticsOutlined);
MemoForwardRef.displayName = "Analytics";
export default withSystemIcon(MemoForwardRef, "SvgAnalyticsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AnalyticsOutlined.js.map