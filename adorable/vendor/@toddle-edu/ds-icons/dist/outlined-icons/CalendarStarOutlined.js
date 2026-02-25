import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgCalendarStarOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M10 2a1 1 0 011 1v1H9V3a1 1 0 011-1zM22 2a1 1 0 011 1v1h-2V3a1 1 0 011-1zM9 7V6h2v1a1 1 0 11-2 0zM21 7V6h2v1a1 1 0 11-2 0z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M3 9a5 5 0 015-5h16a5 5 0 015 5v16a5 5 0 01-5 5H8a5 5 0 01-5-5V9zm5-3a3 3 0 00-3 3v16a3 3 0 003 3h16a3 3 0 003-3V9a3 3 0 00-3-3H8z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M14.74 12.102c.468-1.178 2.113-1.178 2.581 0l.961 2.42 2.472.208c1.297.109 1.666 1.69.807 2.46l-1.915 1.718.588 2.583a1.413 1.413 0 01-.52 1.444 1.371 1.371 0 01-1.578.065l-2.105-1.347L13.925 23a1.37 1.37 0 01-1.578-.065 1.413 1.413 0 01-.52-1.444l.588-2.583L10.5 17.19c-.86-.77-.49-2.351.807-2.46l2.472-.207.961-2.421zm1.29 2.17l-.53 1.334c-.188.476-.632.832-1.175.878l-1.479.124 1.162 1.042c.39.35.545.88.433 1.372l-.34 1.491 1.187-.759a1.376 1.376 0 011.485 0l1.187.76-.34-1.492a1.421 1.421 0 01.434-1.372l1.161-1.042-1.48-.124a1.393 1.393 0 01-1.174-.878l-.53-1.335z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgCalendarStarOutlined);
MemoForwardRef.displayName = "CalendarStar";
export default withSystemIcon(MemoForwardRef, "SvgCalendarStarOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=CalendarStarOutlined.js.map