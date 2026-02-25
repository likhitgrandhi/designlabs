import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBulbSparkleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M51.258 31.166l-.635-3.115c-.139-.678-1.107-.678-1.246 0l-.635 3.115a15.596 15.596 0 01-12.357 12.2c-.504.096-.536.806-.042.947l.246.071A17.55 17.55 0 0148.9 57.489l.456 2.078c.152.691 1.138.691 1.29 0l.456-2.078a17.55 17.55 0 0112.31-13.105l.246-.07c.494-.142.462-.852-.042-.948a15.596 15.596 0 01-12.357-12.2z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 40.625C15.625 21.64 31.015 6.25 50 6.25s34.375 15.39 34.375 34.375c0 9.878-4.17 18.786-10.837 25.052-2.912 2.736-4.788 6.023-4.788 9.294 0 3.413-2.759 6.279-6.25 6.279H37.499c-3.493 0-6.248-2.868-6.248-6.279 0-3.271-1.877-6.558-4.788-9.294-6.667-6.266-10.837-15.174-10.837-25.052zM50 12.5c-15.533 0-28.125 12.592-28.125 28.125 0 8.082 3.405 15.364 8.868 20.498C34.334 64.5 37.5 69.318 37.5 74.971v.008l.002.005.011.016h24.973c.006-.006.012-.017.012-.017s.002-.005.002-.012c0-5.653 3.165-10.472 6.757-13.848 5.463-5.134 8.868-12.416 8.868-20.498C78.125 25.092 65.533 12.5 50 12.5z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M34.375 90.625c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125z" })));
});
const MemoForwardRef = React.memo(SvgBulbSparkleOutlined);
MemoForwardRef.displayName = "BulbSparkle";
export default withSystemIcon(MemoForwardRef, "SvgBulbSparkleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BulbSparkleOutlined.js.map