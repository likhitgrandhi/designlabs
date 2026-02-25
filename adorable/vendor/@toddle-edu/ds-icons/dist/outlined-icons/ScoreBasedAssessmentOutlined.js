import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgScoreBasedAssessmentOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M50.818 28.134A37.5 37.5 0 0013.07 72.137a3.125 3.125 0 11-6.155 1.085 43.75 43.75 0 0168.179-43.435 3.125 3.125 0 11-3.585 5.12 37.5 37.5 0 00-20.69-6.773zM81.484 39.764a3.125 3.125 0 014.352.767 43.75 43.75 0 017.248 32.691 3.125 3.125 0 11-6.155-1.085 37.5 37.5 0 00-6.213-28.021 3.125 3.125 0 01.768-4.352zM70.96 49.085a3.125 3.125 0 10-4.42-4.42l-18.75 18.75a3.125 3.125 0 104.42 4.42l18.75-18.75z" })));
});
const MemoForwardRef = React.memo(SvgScoreBasedAssessmentOutlined);
MemoForwardRef.displayName = "ScoreBasedAssessment";
export default withSystemIcon(MemoForwardRef, "SvgScoreBasedAssessmentOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ScoreBasedAssessmentOutlined.js.map