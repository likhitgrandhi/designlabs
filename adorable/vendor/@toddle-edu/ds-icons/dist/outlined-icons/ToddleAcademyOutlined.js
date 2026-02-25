import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgToddleAcademyOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M45.483 34.9a3.125 3.125 0 00-4.858 2.6v25a3.125 3.125 0 004.858 2.6l18.75-12.5a3.125 3.125 0 000-5.2l-18.75-12.5z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zM25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V25A9.375 9.375 0 0075 15.625H25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgToddleAcademyOutlined);
MemoForwardRef.displayName = "ToddleAcademy";
export default withSystemIcon(MemoForwardRef, "SvgToddleAcademyOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ToddleAcademyOutlined.js.map