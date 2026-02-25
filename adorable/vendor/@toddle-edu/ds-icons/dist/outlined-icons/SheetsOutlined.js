import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSheetsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zm6.25 21.875V75A9.375 9.375 0 0025 84.375h9.375v-37.5h-18.75zm18.75-6.25h-18.75V25A9.375 9.375 0 0125 15.625h9.375v25zm6.25 6.25v37.5H75A9.375 9.375 0 0084.375 75V46.875h-43.75zm43.75-6.25h-43.75v-25H75A9.375 9.375 0 0184.375 25v15.625z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSheetsOutlined);
MemoForwardRef.displayName = "Sheets";
export default withSystemIcon(MemoForwardRef, "SvgSheetsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SheetsOutlined.js.map