import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBulbOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25c-18.985 0-34.375 15.39-34.375 34.375 0 9.878 4.17 18.786 10.837 25.052 2.912 2.736 4.788 6.023 4.788 9.294 0 3.41 2.755 6.279 6.248 6.279H62.5c3.49 0 6.249-2.866 6.249-6.279 0-3.271 1.876-6.558 4.788-9.294 6.667-6.266 10.837-15.174 10.837-25.052C84.375 21.64 68.985 6.25 50 6.25zM21.875 40.625C21.875 25.092 34.467 12.5 50 12.5s28.125 12.592 28.125 28.125c0 8.082-3.405 15.364-8.868 20.498C65.665 64.5 62.5 69.318 62.5 74.971v.007l-.002.005a.057.057 0 01-.012.017h-9.361V53.125a3.125 3.125 0 10-6.25 0V75h-9.362a.06.06 0 01-.01-.016c-.002-.002-.002-.005-.002-.005l-.001-.008c0-5.653-3.166-10.472-6.757-13.848-5.463-5.134-8.868-12.416-8.868-20.498z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M34.375 90.625c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125z" })));
});
const MemoForwardRef = React.memo(SvgBulbOutlined);
MemoForwardRef.displayName = "Bulb";
export default withSystemIcon(MemoForwardRef, "SvgBulbOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BulbOutlined.js.map