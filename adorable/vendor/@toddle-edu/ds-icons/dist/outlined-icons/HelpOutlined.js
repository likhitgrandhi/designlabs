import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHelpOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M45.313 70.313a4.688 4.688 0 109.375 0 4.688 4.688 0 00-9.376 0zM43.75 37.5a6.25 6.25 0 1110.113 4.913c-1.362 1.074-3.057 2.46-4.406 4.119-1.363 1.676-2.582 3.885-2.582 6.593v3.125a3.125 3.125 0 106.25 0v-3.125c0-.744.324-1.595 1.181-2.65.872-1.072 2.076-2.09 3.425-3.152A12.483 12.483 0 0062.5 37.5C62.5 30.596 56.904 25 50 25s-12.5 5.596-12.5 12.5a3.125 3.125 0 106.25 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zM50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5 87.5 70.71 87.5 50 70.71 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHelpOutlined);
MemoForwardRef.displayName = "Help";
export default withSystemIcon(MemoForwardRef, "SvgHelpOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HelpOutlined.js.map