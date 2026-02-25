import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageLineUserOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M4 23.333V9a3 3 0 013-3h18a3 3 0 013 3v6.462a1 1 0 002 0V9a5 5 0 00-5-5H7a5 5 0 00-5 5v14.333A4.667 4.667 0 006.667 28h4.606a1 1 0 000-2H6.667A2.667 2.667 0 014 23.333z" }),
        React.createElement("path", { d: "M23 21a6.999 6.999 0 016.144 3.643c.62 1.134.364 2.3-.33 3.113C28.15 28.532 27.099 29 26 29h-6c-1.099 0-2.15-.468-2.814-1.244-.694-.814-.95-1.979-.33-3.113A6.999 6.999 0 0123 21zm0 2a4.999 4.999 0 00-4.39 2.604c-.174.318-.125.591.098.853.255.299.734.543 1.292.543h6c.558 0 1.037-.244 1.292-.543.223-.262.272-.535.098-.853A4.999 4.999 0 0023 23z" }),
        React.createElement("path", { d: "M25 19a2 2 0 10-4 0 2 2 0 004 0zm2 0a4 4 0 11-8 0 4 4 0 018 0zM20 10a1 1 0 110 2H10a1 1 0 110-2h10zM15 15a1 1 0 110 2h-5a1 1 0 110-2h5z" })));
});
const MemoForwardRef = React.memo(SvgPageLineUserOutlined);
MemoForwardRef.displayName = "PageLineUser";
export default withSystemIcon(MemoForwardRef, "SvgPageLineUserOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageLineUserOutlined.js.map