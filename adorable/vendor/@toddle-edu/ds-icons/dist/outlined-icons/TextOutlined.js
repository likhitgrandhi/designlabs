import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTextOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M32.678 22.146c.764.34 1.324.948 1.619 1.665l21.995 49.402a3.125 3.125 0 11-5.71 2.543l-7.292-16.38H19.523l-7.292 16.38a3.125 3.125 0 11-5.71-2.543l21.995-49.402a3.114 3.114 0 011.619-1.665 3.114 3.114 0 012.543 0zm7.83 30.98l-9.101-20.44-9.101 20.44h18.201zM54.166 59.376c0-10.356 8.395-18.75 18.75-18.75a18.699 18.699 0 0113.7 5.948V43.75a3.125 3.125 0 116.25 0V75a3.125 3.125 0 01-6.25 0v-2.823a18.699 18.699 0 01-13.7 5.948c-10.355 0-18.75-8.395-18.75-18.75zm18.75-12.5c-6.904 0-12.5 5.596-12.5 12.5 0 6.903 5.596 12.5 12.5 12.5s12.5-5.597 12.5-12.5c0-6.904-5.596-12.5-12.5-12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgTextOutlined);
MemoForwardRef.displayName = "Text";
export default withSystemIcon(MemoForwardRef, "SvgTextOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TextOutlined.js.map