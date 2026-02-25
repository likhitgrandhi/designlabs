import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSlidesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M71.875 49.99a21.875 21.875 0 10-43.75 0 21.875 21.875 0 0043.75.01v-.01zm-25-15.3a15.623 15.623 0 00-7.923 26.358 15.625 15.625 0 0026.357-7.923H49.97A3.125 3.125 0 0146.876 50V34.69zm6.25 0v12.185h12.184a15.624 15.624 0 00-12.184-12.184z", clipRule: "evenodd" }),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zM25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V25A9.375 9.375 0 0075 15.625H25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSlidesOutlined);
MemoForwardRef.displayName = "Slides";
export default withSystemIcon(MemoForwardRef, "SvgSlidesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SlidesOutlined.js.map