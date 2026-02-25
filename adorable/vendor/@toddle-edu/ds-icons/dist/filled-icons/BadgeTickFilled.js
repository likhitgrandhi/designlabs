import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgBadgeTickFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M67.374 11.337l-3.896.974a6.25 6.25 0 01-5.936-1.644L54.42 7.544a6.25 6.25 0 00-8.838 0l-3.123 3.123a6.25 6.25 0 01-5.936 1.644l-3.896-.974a6.25 6.25 0 00-7.58 4.548l-.922 3.691a6.25 6.25 0 01-4.548 4.548l-3.691.922a6.25 6.25 0 00-4.548 7.58l.974 3.896a6.25 6.25 0 01-1.644 5.935L7.544 45.58a6.25 6.25 0 000 8.84l3.123 3.122a6.25 6.25 0 011.644 5.935l-.974 3.897a6.25 6.25 0 004.548 7.58l3.691.922a6.25 6.25 0 014.548 4.547l.923 3.692a6.25 6.25 0 007.579 4.547l3.896-.974a6.25 6.25 0 015.936 1.644l3.123 3.123a6.25 6.25 0 008.838 0l3.123-3.123a6.25 6.25 0 015.936-1.644l3.896.974a6.25 6.25 0 007.58-4.547l.922-3.691a6.25 6.25 0 014.548-4.548l3.691-.923a6.25 6.25 0 004.548-7.58l-.974-3.896a6.25 6.25 0 011.644-5.935l3.123-3.123a6.25 6.25 0 000-8.839l-3.123-3.123a6.25 6.25 0 01-1.644-5.935l.974-3.896a6.25 6.25 0 00-4.548-7.58l-3.691-.922a6.25 6.25 0 01-4.548-4.548l-.923-3.691a6.25 6.25 0 00-7.579-4.548zM70.96 39.71a3.125 3.125 0 10-4.42-4.42L43.75 58.08 33.46 47.79a3.125 3.125 0 10-4.42 4.42l12.5 12.5a3.125 3.125 0 004.42 0l25-25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBadgeTickFilled);
MemoForwardRef.displayName = "BadgeTick";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=BadgeTickFilled.js.map