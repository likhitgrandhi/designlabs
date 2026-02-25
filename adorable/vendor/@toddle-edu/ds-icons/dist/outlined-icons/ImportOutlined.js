import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgImportOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M12.5 21.875a9.375 9.375 0 019.375-9.375H37.5a3.125 3.125 0 100-6.25H21.875c-8.63 0-15.625 6.996-15.625 15.625v56.25c0 8.63 6.996 15.625 15.625 15.625h56.25c8.63 0 15.625-6.996 15.625-15.625V62.5a3.125 3.125 0 10-6.25 0v15.625a9.375 9.375 0 01-9.375 9.375h-56.25a9.375 9.375 0 01-9.375-9.375v-56.25z" }),
        React.createElement("path", { d: "M66.54 47.79L53.125 61.206V46.875C53.125 27.89 68.515 12.5 87.5 12.5h3.125a3.125 3.125 0 100-6.25H87.5c-22.437 0-40.625 18.188-40.625 40.625v14.33L33.46 47.79a3.125 3.125 0 10-4.42 4.42l18.75 18.75a3.125 3.125 0 004.42 0l18.75-18.75a3.125 3.125 0 10-4.42-4.42z" })));
});
const MemoForwardRef = React.memo(SvgImportOutlined);
MemoForwardRef.displayName = "Import";
export default withSystemIcon(MemoForwardRef, "SvgImportOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ImportOutlined.js.map