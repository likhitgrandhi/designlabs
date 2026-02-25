import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgNomenclatureOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M3 22V10a4 4 0 014-4h17v2H7a2 2 0 00-2 2v12a2 2 0 002 2h17v2H7a4 4 0 01-4-4zM28 4.083v23.833h-2V4.083h2z" }),
        React.createElement("path", { d: "M29.994 28.027c-.052.51-.457.915-.967.967l-.11.006h-3.834l-.11-.006a1.083 1.083 0 010-2.155l.11-.006h3.834l.11.006c.547.055.973.517.973 1.078l-.006.11zm0-23.833c-.052.51-.457.915-.967.967l-.11.006h-3.834l-.11-.006a1.084 1.084 0 010-2.155l.11-.006h3.834l.11.006c.546.055.973.516.973 1.077l-.006.111zM13 12a1 1 0 110 2H9a1 1 0 110-2h4z" }),
        React.createElement("path", { d: "M10 19v-6a1 1 0 112 0v6a1 1 0 11-2 0z" })));
});
const MemoForwardRef = React.memo(SvgNomenclatureOutlined);
MemoForwardRef.displayName = "Nomenclature";
export default withSystemIcon(MemoForwardRef, "SvgNomenclatureOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=NomenclatureOutlined.js.map