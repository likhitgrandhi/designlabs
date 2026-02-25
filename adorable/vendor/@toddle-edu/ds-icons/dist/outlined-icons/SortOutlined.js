import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSortOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M77.731 21.875c-1.387 5.391-6.281 9.375-12.106 9.375s-10.719-3.984-12.106-9.375H9.375a3.125 3.125 0 110-6.25h44.144C54.906 10.234 59.8 6.25 65.625 6.25c5.825 0 10.719 3.984 12.106 9.375h12.894a3.125 3.125 0 110 6.25H77.731zm-5.856-3.125a6.25 6.25 0 11-12.5 0 6.25 6.25 0 0112.5 0zM9.375 46.875a3.125 3.125 0 100 6.25h12.894c1.387 5.391 6.282 9.375 12.106 9.375 5.825 0 10.719-3.984 12.106-9.375h44.144a3.125 3.125 0 100-6.25H46.481C45.094 41.484 40.2 37.5 34.375 37.5c-5.825 0-10.719 3.984-12.106 9.375H9.375zm25 9.375a6.25 6.25 0 110-12.5 6.25 6.25 0 010 12.5zM6.25 81.25c0-1.726 1.4-3.125 3.125-3.125h44.144c1.387-5.391 6.282-9.375 12.106-9.375 5.829 0 10.725 3.99 12.11 9.386.087-.007.175-.011.265-.011h12.625a3.125 3.125 0 110 6.25H78c-.09 0-.178-.004-.266-.011-1.384 5.397-6.28 9.386-12.109 9.386-5.825 0-10.719-3.984-12.106-9.375H9.375A3.125 3.125 0 016.25 81.25zm65.625 0a6.25 6.25 0 11-12.5 0 6.25 6.25 0 0112.5 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSortOutlined);
MemoForwardRef.displayName = "Sort";
export default withSystemIcon(MemoForwardRef, "SvgSortOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SortOutlined.js.map