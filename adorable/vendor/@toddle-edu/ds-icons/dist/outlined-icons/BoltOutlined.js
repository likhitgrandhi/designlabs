import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBoltOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M60.144 6.267a3.125 3.125 0 012.786 3.43L59.675 41.08l21.956 2.694a3.125 3.125 0 011.829 5.312l-43.75 43.75a3.118 3.118 0 01-2.43.907 3.125 3.125 0 01-3.335-3.44l3.255-31.38-21.956-2.695a3.125 3.125 0 01-1.829-5.312l43.75-43.75a3.118 3.118 0 012.43-.907c.18-.013.363-.01.549.009zm-19.125 76.42l33.49-33.49-18.64-2.288a3.125 3.125 0 01-2.727-3.425l2.714-26.17-33.49 33.49 18.64 2.288a3.125 3.125 0 012.727 3.424l-2.714 26.17z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBoltOutlined);
MemoForwardRef.displayName = "Bolt";
export default withSystemIcon(MemoForwardRef, "SvgBoltOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BoltOutlined.js.map