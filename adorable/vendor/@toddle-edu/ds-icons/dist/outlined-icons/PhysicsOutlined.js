import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPhysicsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M11.293 7.707l1.414-1.414 4 4-1.414 1.414-4-4z" }),
        React.createElement("path", { d: "M5.274 26.995C1.02 22.936.826 16.209 4.84 11.912l8.723-9.338a2 2 0 012.876-.049l3.077 3.078a2 2 0 01.034 2.795l-8.977 9.409a2.509 2.509 0 003.63 3.463l9.566-10.021a2 2 0 012.86-.033l2.894 2.894a2 2 0 01.046 2.781l-9.059 9.675c-4.076 4.354-10.92 4.547-15.236.43zM18.102 7.017l-3.077-3.078-8.723 9.338A8.727 8.727 0 0019.05 25.198l9.059-9.674-2.894-2.895-9.566 10.022a4.509 4.509 0 01-6.523-6.226l8.976-9.409z" }),
        React.createElement("path", { d: "M20.31 15.723l1.38-1.447 4.477 4.271-1.38 1.447-4.477-4.27z" })));
});
const MemoForwardRef = React.memo(SvgPhysicsOutlined);
MemoForwardRef.displayName = "Physics";
export default withSystemIcon(MemoForwardRef, "SvgPhysicsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PhysicsOutlined.js.map