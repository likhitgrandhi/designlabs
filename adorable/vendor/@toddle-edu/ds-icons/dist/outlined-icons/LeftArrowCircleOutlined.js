import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLeftArrowCircleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M38.794 46.875l7.166-7.165a3.125 3.125 0 10-4.42-4.42l-12.5 12.5-.017.017A3.115 3.115 0 0028.125 50c0 .854.343 1.629.898 2.193l.017.017 12.5 12.5a3.125 3.125 0 104.42-4.42l-7.166-7.165H68.75a3.125 3.125 0 100-6.25H38.794z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zM50 12.5c-20.71 0-37.5 16.79-37.5 37.5S29.29 87.5 50 87.5 87.5 70.71 87.5 50 70.71 12.5 50 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgLeftArrowCircleOutlined);
MemoForwardRef.displayName = "LeftArrowCircle";
export default withSystemIcon(MemoForwardRef, "SvgLeftArrowCircleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LeftArrowCircleOutlined.js.map