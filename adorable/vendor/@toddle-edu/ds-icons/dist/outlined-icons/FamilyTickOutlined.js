import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFamilyTickOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M31.25 59.375c-8.45 0-15.984 6.667-18.147 16.355-.13.586.026 1.103.443 1.549.449.48 1.196.846 2.079.846h7.813a3.125 3.125 0 110 6.25h-7.813c-4.93 0-9.917-4.206-8.622-10.007C9.667 62.44 19.284 53.125 31.25 53.125a3.125 3.125 0 110 6.25z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M39.062 34.375a8.594 8.594 0 101.15 17.111 3.125 3.125 0 01.826 6.196 14.95 14.95 0 01-1.976.13c-8.197 0-14.843-6.645-14.843-14.843s6.645-14.844 14.843-14.844a3.125 3.125 0 110 6.25z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M59.375 53.125c-15.04 0-27.831 9.66-32.492 23.124-.718 2.072-.198 3.968 1.155 5.468 1.409 1.563 3.725 2.658 6.337 2.658H56.25a3.125 3.125 0 010 6.25H34.375c-4.292 0-8.327-1.78-10.98-4.723-2.709-3.006-3.96-7.247-2.418-11.698C26.482 58.3 41.59 46.875 59.375 46.875a3.125 3.125 0 110 6.25z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M59.375 15.625c-8.63 0-15.625 6.996-15.625 15.625 0 8.63 6.995 15.625 15.625 15.625C68.005 46.875 75 39.879 75 31.25c0-8.63-6.996-15.625-15.625-15.625zM37.5 31.25c0-12.081 9.794-21.875 21.875-21.875S81.25 19.169 81.25 31.25s-9.794 21.875-21.875 21.875S37.5 43.331 37.5 31.25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M92.835 54.04a3.125 3.125 0 010 4.42L70.96 80.335a3.125 3.125 0 01-4.42 0l-9.375-9.375a3.125 3.125 0 114.42-4.42l7.165 7.166L88.415 54.04a3.125 3.125 0 014.42 0z" })));
});
const MemoForwardRef = React.memo(SvgFamilyTickOutlined);
MemoForwardRef.displayName = "FamilyTick";
export default withSystemIcon(MemoForwardRef, "SvgFamilyTickOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FamilyTickOutlined.js.map