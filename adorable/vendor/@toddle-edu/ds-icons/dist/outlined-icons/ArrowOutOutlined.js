import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgArrowOutOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V57.5a3.125 3.125 0 116.25 0V75c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25c0-8.63 6.996-15.625 15.625-15.625h17.5a3.125 3.125 0 110 6.25H25z" }),
        React.createElement("path", { d: "M84.375 20.044L52.21 52.21a3.125 3.125 0 11-4.42-4.42l32.166-32.165H62.5a3.125 3.125 0 110-6.25h25a3.116 3.116 0 012.213.919c.6.602.905 1.388.912 2.177M84.375 20.044V37.5a3.125 3.125 0 106.25 0V12.504" })));
});
const MemoForwardRef = React.memo(SvgArrowOutOutlined);
MemoForwardRef.displayName = "ArrowOut";
export default withSystemIcon(MemoForwardRef, "SvgArrowOutOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ArrowOutOutlined.js.map