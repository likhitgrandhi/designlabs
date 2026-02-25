import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgQuestionMarkBlankOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M45.313 70.313a4.688 4.688 0 109.375 0 4.688 4.688 0 00-9.376 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M50 18.75c-6.153 0-10.938 4.774-10.938 10.417a3.125 3.125 0 11-6.25 0C32.813 19.852 40.62 12.5 50 12.5c9.38 0 17.188 7.352 17.188 16.667 0 6.702-4.067 12.411-9.82 15.061-2.781 1.281-4.243 3.153-4.243 4.73v7.292a3.125 3.125 0 11-6.25 0v-7.292c0-5.326 4.389-8.8 7.878-10.407 3.713-1.71 6.184-5.309 6.184-9.384 0-5.643-4.784-10.417-10.937-10.417zM12.5 84.375c0-1.726 1.4-3.125 3.125-3.125h68.75a3.125 3.125 0 110 6.25h-68.75a3.125 3.125 0 01-3.125-3.125z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgQuestionMarkBlankOutlined);
MemoForwardRef.displayName = "QuestionMarkBlank";
export default withSystemIcon(MemoForwardRef, "SvgQuestionMarkBlankOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=QuestionMarkBlankOutlined.js.map