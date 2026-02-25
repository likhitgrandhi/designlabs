import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPresentationOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M34.375 34.375c0-1.726 1.4-3.125 3.125-3.125h25a3.125 3.125 0 110 6.25h-25a3.125 3.125 0 01-3.125-3.125zM37.5 50a3.125 3.125 0 100 6.25h25a3.125 3.125 0 100-6.25h-25z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M36.306 81.25h27.388l5.386 10.773a3.125 3.125 0 005.59-2.795l-3.988-7.978h.151c10.48 0 19.792-7.562 19.792-17.675v-41.7c0-8.63-6.996-15.625-15.625-15.625H25c-8.63 0-15.625 6.996-15.625 15.625v41.7c0 10.113 9.311 17.675 19.792 17.675h.152l-3.989 7.978a3.125 3.125 0 005.59 2.794l5.386-10.772zM25 12.5a9.375 9.375 0 00-9.375 9.375v41.7C15.625 69.466 21.314 75 29.167 75h41.666c7.853 0 13.542-5.534 13.542-11.425v-41.7A9.375 9.375 0 0075 12.5H25z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPresentationOutlined);
MemoForwardRef.displayName = "Presentation";
export default withSystemIcon(MemoForwardRef, "SvgPresentationOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PresentationOutlined.js.map