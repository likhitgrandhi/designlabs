import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgUpDownArrowOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M10.29 29.04a3.125 3.125 0 104.42 4.42l13.415-13.416V62.5a3.125 3.125 0 106.25 0V20.044L47.79 33.46a3.125 3.125 0 104.42-4.42L33.46 10.29a3.125 3.125 0 00-4.42 0L10.29 29.04zM71.875 79.956V37.5a3.125 3.125 0 10-6.25 0v42.456L52.21 66.54a3.125 3.125 0 10-4.42 4.42l18.75 18.75a3.125 3.125 0 004.42 0l18.75-18.75a3.125 3.125 0 10-4.42-4.42L71.875 79.956z" })));
});
const MemoForwardRef = React.memo(SvgUpDownArrowOutlined);
MemoForwardRef.displayName = "UpDownArrow";
export default withSystemIcon(MemoForwardRef, "SvgUpDownArrowOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=UpDownArrowOutlined.js.map