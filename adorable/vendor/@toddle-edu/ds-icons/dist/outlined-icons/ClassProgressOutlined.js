import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgClassProgressOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M87.5 21.875c0-8.63-6.996-15.625-15.625-15.625h-43.75c-8.63 0-15.625 6.996-15.625 15.625v56.25c0 8.63 6.996 15.625 15.625 15.625H37.5a3.125 3.125 0 100-6.25h-9.375a9.375 9.375 0 01-9.375-9.375v-56.25a9.375 9.375 0 019.375-9.375h43.75a9.375 9.375 0 019.375 9.375v18.75a3.125 3.125 0 106.25 0v-18.75z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M81.196 70.83a12.453 12.453 0 003.179-8.33c0-6.904-5.596-12.5-12.5-12.5s-12.5 5.596-12.5 12.5c0 3.2 1.202 6.118 3.18 8.33-6.372 3.004-11.057 8.996-12.255 16.168-.662 3.961 2.669 6.752 5.95 6.752H87.5c3.281 0 6.612-2.79 5.95-6.752-1.198-7.172-5.883-13.163-12.254-16.169zm5.992 16.67C85.742 80.37 79.432 75 71.875 75c-7.558 0-13.867 5.369-15.313 12.5h30.626zm-21.563-25a6.25 6.25 0 1112.5 0 6.25 6.25 0 01-12.5 0z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M31.25 28.125c0-1.726 1.4-3.125 3.125-3.125h31.25a3.125 3.125 0 110 6.25h-31.25a3.125 3.125 0 01-3.125-3.125zM34.375 43.75a3.125 3.125 0 100 6.25H50a3.125 3.125 0 100-6.25H34.375z" })));
});
const MemoForwardRef = React.memo(SvgClassProgressOutlined);
MemoForwardRef.displayName = "ClassProgress";
export default withSystemIcon(MemoForwardRef, "SvgClassProgressOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ClassProgressOutlined.js.map