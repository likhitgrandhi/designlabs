import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 8a3 3 0 00-2.846-2.996L24 5H8a3 3 0 00-3 3v16a3 3 0 003 3h16a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5h16l.257.007A5 5 0 0129 8v16z" }),
        React.createElement("path", { d: "M14.831 10.813c.475-.973 1.863-.973 2.338 0l.044.101.98 2.468 2.524.213.111.012c1.09.175 1.41 1.508.72 2.232l-.073.07-1.953 1.75.6 2.632.02.103c.076.51-.146.98-.51 1.256-.367.28-.904.373-1.386.117l-.096-.056L16 20.335l-2.15 1.376a1.288 1.288 0 01-1.483-.06 1.33 1.33 0 01-.49-1.36l.6-2.632-1.952-1.75c-.81-.726-.459-2.212.758-2.314l2.523-.213.981-2.468.044-.1zm.562 3.542a1.314 1.314 0 01-.918.797l-.187.03-1.673.14 1.306 1.171.128.131c.233.276.34.633.307.985l-.027.175-.386 1.69 1.36-.869.164-.09a1.292 1.292 0 011.066 0l.164.09 1.359.869-.385-1.69a1.337 1.337 0 01.408-1.29l1.305-1.173-1.672-.14a1.305 1.305 0 01-1.027-.662l-.078-.164L16 12.826l-.607 1.53z" })));
});
const MemoForwardRef = React.memo(SvgPageStarOutlined);
MemoForwardRef.displayName = "PageStar";
export default withSystemIcon(MemoForwardRef, "SvgPageStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageStarOutlined.js.map