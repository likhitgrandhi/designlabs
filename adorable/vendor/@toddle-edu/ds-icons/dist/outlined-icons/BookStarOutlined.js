import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBookStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M4 7a5 5 0 015-5h14a5 5 0 015 5v18a5 5 0 01-5 5H9a5 5 0 01-5-5V7zm5-3a3 3 0 00-3 3v18a3 3 0 003 3h14a3 3 0 003-3V7a3 3 0 00-3-3H9z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M4 7a5 5 0 015-5h14a5 5 0 015 5v10a7 7 0 01-7 7H4V7zm5-3a3 3 0 00-3 3v15h15a5 5 0 005-5V7a3 3 0 00-3-3H9z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M14.71 7.883c.467-1.177 2.113-1.177 2.58 0l.962 2.42 2.471.208c1.297.11 1.667 1.69.808 2.46l-1.916 1.718.588 2.583a1.413 1.413 0 01-.52 1.444 1.37 1.37 0 01-1.577.065L16 17.434l-2.106 1.347a1.37 1.37 0 01-1.578-.065 1.413 1.413 0 01-.52-1.444l.589-2.583-1.916-1.718c-.859-.77-.489-2.35.808-2.46l2.471-.207.962-2.421zm1.29 2.17l-.53 1.334c-.19.476-.632.832-1.175.878l-1.48.124 1.162 1.042c.39.35.545.88.433 1.372l-.34 1.491 1.187-.759a1.376 1.376 0 011.486 0l1.187.76-.34-1.492a1.42 1.42 0 01.433-1.372l1.161-1.042-1.479-.124a1.393 1.393 0 01-1.175-.878L16 10.052z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgBookStarOutlined);
MemoForwardRef.displayName = "BookStar";
export default withSystemIcon(MemoForwardRef, "SvgBookStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BookStarOutlined.js.map