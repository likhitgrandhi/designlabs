import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPageGridOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M23.265 40.625a3.472 3.472 0 11-6.944 0 3.472 3.472 0 016.944 0zM40.626 44.097a3.472 3.472 0 100-6.944 3.472 3.472 0 000 6.944zM33.682 57.986a3.472 3.472 0 11-6.944 0 3.472 3.472 0 016.944 0zM30.21 26.736a3.472 3.472 0 100-6.944 3.472 3.472 0 000 6.944zM54.515 57.986a3.472 3.472 0 11-6.944 0 3.472 3.472 0 016.944 0zM51.043 26.736a3.472 3.472 0 100-6.944 3.472 3.472 0 000 6.944zM64.932 40.625a3.472 3.472 0 11-6.944 0 3.472 3.472 0 016.944 0z" }),
        React.createElement("path", { fillRule: "evenodd", d: "M15.625 6.25a9.375 9.375 0 00-9.375 9.375v50A9.375 9.375 0 0015.625 75h10.979v9.375a9.375 9.375 0 009.375 9.375h48.398a9.375 9.375 0 009.374-9.375V35.978a9.375 9.375 0 00-9.375-9.375H75V15.625a9.375 9.375 0 00-9.375-9.375h-50zM75.733 87.5h8.643c1.726 0 3.125-1.4 3.125-3.125v-8.643L75.733 87.5zM87.5 66.893v-10.39L73.818 70.184a9.42 9.42 0 01-3.633 3.633L56.503 87.5h10.391l20.607-20.607zM47.831 87.5c.138-.246.311-.478.52-.687L60.165 75H49.771l-12.5 12.5h10.56zm-14.977-4.422L40.932 75h-8.078v8.078zM75 60.164l11.813-11.813c.21-.21.442-.383.688-.52V37.27L75 49.77v10.394zm0-19.232l8.08-8.08H75v8.08zM12.5 15.625c0-1.726 1.4-3.125 3.125-3.125h50c1.726 0 3.125 1.4 3.125 3.125v50c0 1.726-1.4 3.125-3.125 3.125h-50a3.125 3.125 0 01-3.125-3.125v-50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPageGridOutlined);
MemoForwardRef.displayName = "PageGrid";
export default withSystemIcon(MemoForwardRef, "SvgPageGridOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PageGridOutlined.js.map