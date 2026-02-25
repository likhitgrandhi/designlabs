import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageStarLineOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M27 8a3 3 0 00-2.846-2.996L24 5H8a3 3 0 00-3 3v16a3 3 0 003 3h16a3 3 0 003-3V8zm2 16a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5h16l.257.007A5 5 0 0129 8v16z" }),
        React.createElement("path", { d: "M19 22a1 1 0 110 2h-6a1 1 0 110-2h6zM16 8a1 1 0 01.825.435l1.21 1.764 2.052.606a1 1 0 01.51 1.569l-1.306 1.695.06 2.14a1 1 0 01-1.335.97L16 16.46l-2.016.718a1 1 0 01-1.335-.97l.059-2.14-1.305-1.695a1 1 0 01.51-1.57l2.052-.605 1.21-1.764.076-.097A1 1 0 0116 8zm-.586 3.624a1 1 0 01-.542.394l-.995.292.633.822c.14.182.213.408.207.638l-.03 1.035.978-.347.166-.044a1 1 0 01.504.044l.976.347-.028-1.035c-.006-.23.067-.456.207-.638l.632-.822-.994-.292a1 1 0 01-.542-.394L16 10.769l-.586.855z" })));
});
const MemoForwardRef = React.memo(SvgPageStarLineOutlined);
MemoForwardRef.displayName = "PageStarLine";
export default withSystemIcon(MemoForwardRef, "SvgPageStarLineOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageStarLineOutlined.js.map