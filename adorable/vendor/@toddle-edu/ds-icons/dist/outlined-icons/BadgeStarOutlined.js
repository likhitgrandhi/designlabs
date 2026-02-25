import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBadgeStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M13 26.586V21h-2v6.793c0 1.336 1.616 2.006 2.56 1.06L16 26.415l2.44 2.44c.944.945 2.56.275 2.56-1.061V21h-2v5.586l-1.94-1.94a1.5 1.5 0 00-2.12 0L13 26.586zM16 8a1 1 0 01.825.435l1.21 1.765 2.052.605a1 1 0 01.51 1.569l-1.305 1.696.059 2.139a1 1 0 01-1.335.97L16 16.46l-2.016.717a1 1 0 01-1.335-.97l.06-2.138-1.306-1.696a1 1 0 01.51-1.57l2.053-.604 1.21-1.765A1 1 0 0116 8zm0 2.769l-.586.855a1 1 0 01-.542.394l-.994.293.632.82a1 1 0 01.207.638l-.028 1.036.976-.347a1 1 0 01.67 0l.976.347-.028-1.036a1 1 0 01.207-.637l.632-.821-.994-.293a1 1 0 01-.542-.394L16 10.769z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M6 13C6 7.477 10.477 3 16 3s10 4.477 10 10-4.477 10-10 10S6 18.523 6 13zm10-8a8 8 0 100 16 8 8 0 000-16z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBadgeStarOutlined);
MemoForwardRef.displayName = "BadgeStar";
export default withSystemIcon(MemoForwardRef, "SvgBadgeStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BadgeStarOutlined.js.map