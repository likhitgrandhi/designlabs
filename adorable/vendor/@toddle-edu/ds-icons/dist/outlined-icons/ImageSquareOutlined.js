import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgImageSquareOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zm6.25 38.794V75A9.375 9.375 0 0025 84.375h48.706L41.004 51.673a9.375 9.375 0 00-13.258 0L15.625 63.794zm63.41 19.67l1.3-1.299-34.911-34.91c-6.102-6.103-15.996-6.103-22.098 0l-7.701 7.7V25A9.375 9.375 0 0125 15.625h50A9.375 9.375 0 0184.375 25v50a9.376 9.376 0 01-5.34 8.464zm-25.91-47.526C53.125 29.896 58.022 25 64.063 25 70.103 25 75 29.897 75 35.938c0 6.04-4.897 10.937-10.938 10.937-6.04 0-10.937-4.897-10.937-10.938zm10.938-4.688a4.688 4.688 0 100 9.375 4.688 4.688 0 000-9.375z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgImageSquareOutlined);
MemoForwardRef.displayName = "ImageSquare";
export default withSystemIcon(MemoForwardRef, "SvgImageSquareOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ImageSquareOutlined.js.map