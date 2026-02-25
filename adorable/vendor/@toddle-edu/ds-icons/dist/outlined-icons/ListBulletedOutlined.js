import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgListBulletedOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M15.625 12.5a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zM37.5 15.625a3.125 3.125 0 100 6.25h50a3.125 3.125 0 100-6.25h-50zM37.5 46.875a3.125 3.125 0 100 6.25h50a3.125 3.125 0 100-6.25h-50zM34.375 81.25c0-1.726 1.4-3.125 3.125-3.125h50a3.125 3.125 0 110 6.25h-50a3.125 3.125 0 01-3.125-3.125zM9.375 50a6.25 6.25 0 1112.5 0 6.25 6.25 0 01-12.5 0zM15.625 75a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5z" })));
});
const MemoForwardRef = React.memo(SvgListBulletedOutlined);
MemoForwardRef.displayName = "ListBulleted";
export default withSystemIcon(MemoForwardRef, "SvgListBulletedOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ListBulletedOutlined.js.map