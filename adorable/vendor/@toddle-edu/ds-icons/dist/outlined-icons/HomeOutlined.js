import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHomeOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M56.586 17.143a9.375 9.375 0 00-13.172 0L15.289 44.907A9.375 9.375 0 0012.5 51.58v26.546a9.375 9.375 0 009.375 9.375h11.458V76.042c0-8.63 6.996-15.625 15.625-15.625h2.084c8.63 0 15.625 6.995 15.625 15.625V87.5h11.458a9.375 9.375 0 009.375-9.375V51.579a9.375 9.375 0 00-2.789-6.672L56.586 17.143zm-17.563-4.448c6.085-6.007 15.869-6.007 21.954 0L89.102 40.46a15.625 15.625 0 014.648 11.12v26.546c0 8.63-6.996 15.625-15.625 15.625H63.542a3.125 3.125 0 01-3.125-3.125V76.042a9.375 9.375 0 00-9.375-9.375h-2.084a9.375 9.375 0 00-9.375 9.375v14.583c0 1.726-1.399 3.125-3.125 3.125H21.875c-8.63 0-15.625-6.996-15.625-15.625V51.579c0-4.179 1.674-8.184 4.648-11.12l28.125-27.764z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHomeOutlined);
MemoForwardRef.displayName = "Home";
export default withSystemIcon(MemoForwardRef, "SvgHomeOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HomeOutlined.js.map