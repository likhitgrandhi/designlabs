import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHashtagOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M49.922 16.318a3.125 3.125 0 10-6.094-1.385l-4.42 19.443H18.75a3.125 3.125 0 100 6.25h19.238l-4.26 18.75H18.75a3.125 3.125 0 100 6.25h13.557l-4.104 18.057a3.125 3.125 0 006.094 1.385l4.419-19.442h15.466l-4.104 18.057a3.125 3.125 0 006.094 1.385l4.419-19.442H81.25a3.125 3.125 0 100-6.25H62.011l4.262-18.75H81.25a3.125 3.125 0 100-6.25H67.693l4.104-18.058a3.125 3.125 0 10-6.094-1.385l-4.42 19.443H45.819l4.104-18.058zm9.941 24.308H44.398l-4.262 18.75h15.466l4.261-18.75z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHashtagOutlined);
MemoForwardRef.displayName = "Hashtag";
export default withSystemIcon(MemoForwardRef, "SvgHashtagOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HashtagOutlined.js.map