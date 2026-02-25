import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M40.625 52.875c3.313 0 3.75-2.313 3.75-3.313s-.438-3.312-3.75-3.312H23.5V35h18.125C45 35 45.5 32.625 45.5 31.562c0-1.062-.5-3.437-3.875-3.437H20.312c-3.187 0-4.687 1.5-4.687 4.688v34.874c0 3.188 1.5 4.688 4.688 4.688h22.5c3.312 0 3.812-2.375 3.812-3.5s-.5-3.5-3.813-3.5H23.5v-12.5h17.125zM78.772 52.875c3.313 0 3.75-2.313 3.75-3.313s-.438-3.312-3.75-3.312H61.647V35h18.125c3.375 0 3.875-2.375 3.875-3.438 0-1.062-.5-3.437-3.875-3.437H58.459c-3.187 0-4.687 1.5-4.687 4.688v34.874c0 3.188 1.5 4.688 4.688 4.688h22.5c3.312 0 3.812-2.375 3.812-3.5s-.5-3.5-3.813-3.5H61.648v-12.5h17.125z" })));
});
const MemoForwardRef = React.memo(SvgEeOutlined);
MemoForwardRef.displayName = "Ee";
export default withSystemIcon(MemoForwardRef, "SvgEeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EeOutlined.js.map