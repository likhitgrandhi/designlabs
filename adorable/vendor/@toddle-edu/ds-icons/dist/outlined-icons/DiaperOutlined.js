import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgDiaperOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 14.063c0-1.726 1.4-3.126 3.125-3.126h75c1.726 0 3.125 1.4 3.125 3.126v35.5a39.499 39.499 0 01-39.499 39.5h-.895A40.856 40.856 0 019.375 48.206V14.062zm75 12.5H68.75a3.125 3.125 0 100 6.25h15.625v9.374c-15.533 0-28.125 12.593-28.125 28.126v12.102a33.25 33.25 0 01-5.124.397h-.895a34.6 34.6 0 01-6.481-.612V70.312c0-15.532-12.592-28.124-28.125-28.124v-9.376H31.25a3.125 3.125 0 100-6.25H15.625v-9.375h68.75v9.375zm-68.75 21.875A34.606 34.606 0 0037.5 80.386V70.313c0-12.082-9.793-21.875-21.874-21.876zM62.5 70.311v10.495a33.244 33.244 0 0021.875-31.243v-1.127c-12.081 0-21.875 9.794-21.875 21.876z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgDiaperOutlined);
MemoForwardRef.displayName = "Diaper";
export default withSystemIcon(MemoForwardRef, "SvgDiaperOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=DiaperOutlined.js.map