import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHelpBulbOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 12.5c-15.533 0-28.125 12.592-28.125 28.125 0 8.082 3.405 15.364 8.868 20.498C34.334 64.5 37.5 69.318 37.5 74.971a.04.04 0 000 .008l.002.005a.06.06 0 00.011.016h24.973a.063.063 0 00.012-.017l.001-.003v-.003l.001-.004v-.002c0-5.653 3.165-10.472 6.757-13.848 5.463-5.134 8.868-12.416 8.868-20.498C78.125 25.092 65.533 12.5 50 12.5zM15.625 40.625C15.625 21.64 31.015 6.25 50 6.25s34.375 15.39 34.375 34.375c0 9.878-4.17 18.786-10.837 25.052-2.912 2.736-4.788 6.023-4.788 9.294 0 3.413-2.759 6.279-6.25 6.279H37.499c-3.493 0-6.248-2.868-6.248-6.279 0-3.271-1.877-6.558-4.788-9.294-6.667-6.266-10.837-15.174-10.837-25.052zm18.75 50c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125zM50 18.75A3.125 3.125 0 1050 25c8.63 0 15.625 6.996 15.625 15.625a3.125 3.125 0 106.25 0c0-12.081-9.794-21.875-21.875-21.875z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHelpBulbOutlined);
MemoForwardRef.displayName = "HelpBulb";
export default withSystemIcon(MemoForwardRef, "SvgHelpBulbOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HelpBulbOutlined.js.map