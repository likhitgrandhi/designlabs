import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEyeHiddenOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M84.376 31.11v.034a3.125 3.125 0 016.249.106c0 .996-.382 2.136-.732 3.02-.409 1.035-1.002 2.268-1.777 3.616-1.148 1.996-2.731 4.305-4.788 6.655.045.04.089.082.132.124l8.838 8.84a3.125 3.125 0 11-4.42 4.418l-8.838-8.838a3.157 3.157 0 01-.14-.15 42.696 42.696 0 01-10.135 6.503l5.816 10.075a3.125 3.125 0 01-5.412 3.125l-6.25-10.826a3.128 3.128 0 01-.098-.182 45.394 45.394 0 01-9.697 1.649l.001.096v12.5a3.125 3.125 0 01-6.25 0v-12.5l.001-.096c-3.5-.219-6.73-.8-9.697-1.65-.03.062-.063.123-.098.184l-6.25 10.825a3.125 3.125 0 11-5.412-3.125l5.816-10.075a42.543 42.543 0 01-8.712-5.328l-7.813 7.813a3.125 3.125 0 01-4.42-4.419l7.613-7.612c-2.667-2.806-4.652-5.629-6.02-8.006-.775-1.348-1.368-2.58-1.777-3.616-.35-.884-.731-2.024-.731-3.02a3.125 3.125 0 016.248-.106v-.034s.007.016.017.05c.028.102.1.362.279.813.281.712.735 1.671 1.382 2.797 1.295 2.25 3.3 5.056 6.09 7.79C28.942 47.993 37.563 53.124 50 53.124c12.438 0 21.059-5.131 26.608-10.566 2.79-2.733 4.796-5.539 6.09-7.789.648-1.126 1.102-2.085 1.383-2.797.178-.451.25-.71.279-.812.01-.035.016-.05.016-.05z" })));
});
const MemoForwardRef = React.memo(SvgEyeHiddenOutlined);
MemoForwardRef.displayName = "EyeHidden";
export default withSystemIcon(MemoForwardRef, "SvgEyeHiddenOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EyeHiddenOutlined.js.map