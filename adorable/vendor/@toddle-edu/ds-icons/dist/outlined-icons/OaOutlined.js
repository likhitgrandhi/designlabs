import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgOaOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M53.813 51.25c0-14.188-10.063-23.125-23.876-23.125-13.625 0-23.687 8.938-23.687 23.125 0 13.813 10.063 23.375 23.688 23.375 13.812 0 23.875-9.563 23.875-23.375zm-8.563 0c0 9.438-6.188 16.313-15.25 16.313-9 0-15.188-6.876-15.188-16.313 0-9.125 6.063-16.188 15.188-16.188 9.188 0 15.25 7.063 15.25 16.188zM87.628 71c1.063 2.563 2.688 3.063 4 3.063 2.125 0 4.063-1.5 4.063-4.063 0-.5-.063-1.25-.5-2.25L79.378 32.437c-1.5-3.312-3.437-3.75-4.937-3.75-1.5 0-3.375.438-4.875 3.75L53.628 67.876c-.437 1-.562 1.688-.562 2.313 0 2.437 1.812 3.874 3.937 3.874 1.313 0 2.938-.5 3.938-3l3.187-7.687h20.313L87.628 71zm-13.25-32.125l7.313 17.75H66.94l7.437-17.75z" })));
});
const MemoForwardRef = React.memo(SvgOaOutlined);
MemoForwardRef.displayName = "Oa";
export default withSystemIcon(MemoForwardRef, "SvgOaOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=OaOutlined.js.map