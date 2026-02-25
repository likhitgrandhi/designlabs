import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgProfileOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M50 6.25C25.837 6.25 6.25 25.837 6.25 50c0 24.162 19.587 43.75 43.75 43.75 24.162 0 43.75-19.588 43.75-43.75C93.75 25.837 74.162 6.25 50 6.25zM12.5 50c0-20.71 16.79-37.5 37.5-37.5S87.5 29.29 87.5 50a37.33 37.33 0 01-7.174 22.063c-4.184-6.54-10.577-11.44-18.279-13.945A18.71 18.71 0 0068.75 43.75C68.75 33.395 60.355 25 50 25s-18.75 8.395-18.75 18.75c0 5.769 2.605 10.929 6.703 14.368-7.7 2.505-14.094 7.404-18.28 13.945A37.331 37.331 0 0112.5 50zm11.497 27.02C30.74 83.51 39.904 87.5 50 87.5s19.26-3.99 26.002-10.48C71.234 68.305 61.76 62.522 50.066 62.5h-.129c-11.697.021-21.172 5.806-25.939 14.52zM50 31.25c-6.904 0-12.5 5.596-12.5 12.5 0 6.885 5.566 12.47 12.443 12.5h.114c6.877-.03 12.443-5.615 12.443-12.5 0-6.904-5.596-12.5-12.5-12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgProfileOutlined);
MemoForwardRef.displayName = "Profile";
export default withSystemIcon(MemoForwardRef, "SvgProfileOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=ProfileOutlined.js.map