import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHeadingOneOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M17.188 18.75a3.125 3.125 0 10-6.25 0v62.5a3.125 3.125 0 106.25 0V53.125h37.5V81.25a3.125 3.125 0 106.25 0v-62.5a3.125 3.125 0 10-6.25 0v28.125h-37.5V18.75zM83.11 54.881l-5.06 4.339a4.4 4.4 0 01-1.09.62 3.53 3.53 0 01-.943.155c-.728 0-1.34-.258-1.835-.775-.496-.517-.745-1.17-.745-1.963 0-.379.1-.775.298-1.188.198-.447.562-.895 1.091-1.343l7.739-6.508c.628-.517 1.173-.86 1.636-1.033.496-.207.943-.31 1.34-.31.297 0 .645.052 1.041.155.43.069.827.258 1.19.568.365.276.662.689.894 1.24.264.55.397 1.274.397 2.17v29.906c0 .723-.116 1.326-.348 1.808-.198.448-.463.792-.793 1.033a2.209 2.209 0 01-.992.465c-.331.103-.612.155-.844.155-.231 0-.529-.052-.892-.155a2.589 2.589 0 01-.993-.465c-.297-.24-.562-.585-.793-1.033-.199-.482-.298-1.085-.298-1.808V54.881z" })));
});
const MemoForwardRef = React.memo(SvgHeadingOneOutlined);
MemoForwardRef.displayName = "HeadingOne";
export default withSystemIcon(MemoForwardRef, "SvgHeadingOneOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HeadingOneOutlined.js.map