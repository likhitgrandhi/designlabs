import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAtlOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M13 25.5a1.5 1.5 0 10-1.5 1.5v2l-.18-.005a3.5 3.5 0 01-3.315-3.315L8 25.5a3.5 3.5 0 013.5-3.5l.18.005A3.5 3.5 0 0115 25.5l-.005.18A3.5 3.5 0 0111.5 29v-2a1.5 1.5 0 001.5-1.5zM24 22.5a1.5 1.5 0 10-1.5 1.5v2l-.18-.005a3.5 3.5 0 01-3.315-3.315L19 22.5a3.5 3.5 0 013.5-3.5l.18.005A3.5 3.5 0 0126 22.5l-.005.18A3.5 3.5 0 0122.5 26v-2a1.5 1.5 0 001.5-1.5zM26 10.5a1.5 1.5 0 10-1.5 1.5v2l-.18-.005a3.5 3.5 0 01-3.315-3.315L21 10.5A3.5 3.5 0 0124.5 7l.18.005A3.5 3.5 0 0128 10.5l-.005.18A3.5 3.5 0 0124.5 14v-2a1.5 1.5 0 001.5-1.5zM9 16a1.5 1.5 0 10-1.5 1.5v2l-.18-.005a3.5 3.5 0 01-3.315-3.315L4 16a3.5 3.5 0 013.5-3.5l.18.005A3.5 3.5 0 0111 16l-.005.18A3.5 3.5 0 017.5 19.5v-2A1.5 1.5 0 009 16zM15.5 6.5A1.5 1.5 0 1014 8v2a3.5 3.5 0 110-7 3.5 3.5 0 010 7V8a1.5 1.5 0 001.5-1.5z" }),
        React.createElement("path", { d: "M16.723 14.435l5.781-3.303.992 1.736-5.8 3.314 3.973 3.575-1.338 1.486-4.024-3.622-2.912 5.826-1.79-.894L14.383 17H9v-2h5.796l-1.278-6.815 1.964-.37 1.24 6.62z" })));
});
const MemoForwardRef = React.memo(SvgAtlOutlined);
MemoForwardRef.displayName = "Atl";
export default withSystemIcon(MemoForwardRef, "SvgAtlOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AtlOutlined.js.map