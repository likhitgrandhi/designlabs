import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgFileNotFoundOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M9.375 25c0-8.63 6.996-15.625 15.625-15.625h50c8.63 0 15.625 6.996 15.625 15.625v50c0 8.63-6.996 15.625-15.625 15.625H25c-8.63 0-15.625-6.996-15.625-15.625V25zM25 15.625A9.375 9.375 0 0015.625 25v50A9.375 9.375 0 0025 84.375h50A9.375 9.375 0 0084.375 75V25A9.375 9.375 0 0075 15.625H25z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M53.181 62.987c0-1.88-1.618-3.325-3.5-3.325-1.925 0-3.5 1.532-3.5 3.413 0 1.881 1.663 3.325 3.5 3.325 1.925 0 3.5-1.531 3.5-3.413zm-.875-11.568c.175-1.4.832-2.275 2.8-3.981 2.713-2.363 4.375-4.026 4.375-7.744 0-5.513-4.287-8.444-9.319-8.444-4.024 0-7.306 1.794-9.012 5.031-.481.919-.525 1.575-.525 1.925 0 1.488 1.05 2.538 2.538 2.538.962 0 1.88-.394 2.493-1.838.744-1.75 2.188-2.887 4.157-2.887 2.58 0 4.112 1.75 4.112 4.025 0 1.75-.919 2.887-2.012 3.894l-1.97 1.88c-1.968 1.882-2.843 3.413-2.843 5.6 0 2.363 1.706 2.845 2.538 2.845.875 0 2.362-.438 2.668-2.844z" })));
});
const MemoForwardRef = React.memo(SvgFileNotFoundOutlined);
MemoForwardRef.displayName = "FileNotFound";
export default withSystemIcon(MemoForwardRef, "SvgFileNotFoundOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=FileNotFoundOutlined.js.map