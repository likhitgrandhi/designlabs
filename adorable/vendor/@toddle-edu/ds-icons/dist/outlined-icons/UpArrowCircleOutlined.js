import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUpArrowCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M46.875 38.794V68.75a3.125 3.125 0 106.25 0V38.794l7.165 7.166a3.125 3.125 0 104.42-4.42L52.23 29.06a3.116 3.116 0 00-2.23-.935c-.873 0-1.663.358-2.23.935L35.29 41.54a3.125 3.125 0 104.42 4.42l7.165-7.166z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.838 25.837 6.25 50 6.25c24.162 0 43.75 19.588 43.75 43.75S74.162 93.75 50 93.75C25.837 93.75 6.25 74.163 6.25 50zM50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5 87.5 70.71 87.5 50 70.71 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgUpArrowCircleOutlined);
MemoForwardRef.displayName = "UpArrowCircle";
export default withSystemIcon(MemoForwardRef, "SvgUpArrowCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UpArrowCircleOutlined.js.map