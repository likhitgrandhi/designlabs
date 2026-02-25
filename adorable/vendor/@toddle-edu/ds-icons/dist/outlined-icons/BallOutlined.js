import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBallOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M24.485 7.515c-4.686-4.687-12.284-4.687-16.97 0-4.687 4.686-4.687 12.284 0 16.97 4.686 4.687 12.284 4.687 16.97 0 4.686-4.686 4.686-12.284 0-16.97zM25.899 6.1c5.467 5.467 5.467 14.331 0 19.799-5.467 5.467-14.332 5.467-19.799 0C.633 20.431.633 11.567 6.1 6.1 11.567.634 20.432.634 25.899 6.1z" }),
        React.createElement("path", { d: "M16.167 2.078l.136.246a10.28 10.28 0 01-13.98 13.979l-.244-.136.972-1.749.244.136a8.281 8.281 0 0011.26-11.26l-.136-.243 1.748-.973zM15.833 29.92l-.136-.244a10.28 10.28 0 0113.979-13.98l.245.137-.972 1.748-.244-.136a8.281 8.281 0 00-11.26 11.26l.136.244-1.748.972z" })));
});
const MemoForwardRef = React.memo(SvgBallOutlined);
MemoForwardRef.displayName = "Ball";
export default withSystemIcon(MemoForwardRef, "SvgBallOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BallOutlined.js.map