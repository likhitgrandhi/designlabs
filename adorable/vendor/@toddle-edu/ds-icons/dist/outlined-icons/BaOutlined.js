import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgBaOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M17.25 35.188h6.313c5.937 0 8.75 1.562 8.75 5.5 0 3.812-2.813 6-8.063 6h-7v-11.5zm0 18.25h7.375c6.375 0 9.563 1.624 9.563 6.25 0 5.812-5.813 6.624-9.876 6.624H17.25V53.438zm8.063 19.5c8.375 0 16.75-3.25 16.75-12.876 0-5.937-4-9.687-9.563-10.437V49.5c4.563-1.375 7.688-4.688 7.688-9.688 0-8.062-6.876-11.124-13.563-11.124H14.062c-3.187 0-4.687 1.5-4.687 4.687V68.25c0 3.188 1.5 4.688 4.688 4.688h11.25zM80.279 70.438c1.062 2.562 2.687 3.062 4 3.062 2.125 0 4.062-1.5 4.062-4.063 0-.5-.062-1.25-.5-2.25L72.03 31.876c-1.5-3.313-3.438-3.75-4.938-3.75-1.5 0-3.375.438-4.875 3.75L46.28 67.313c-.438 1-.563 1.687-.563 2.312 0 2.438 1.813 3.875 3.938 3.875 1.312 0 2.937-.5 3.937-3l3.188-7.688H77.09l3.188 7.626zm-13.25-32.126l7.312 17.75h-14.75l7.438-17.75z" })));
});
const MemoForwardRef = React.memo(SvgBaOutlined);
MemoForwardRef.displayName = "Ba";
export default withSystemIcon(MemoForwardRef, "SvgBaOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=BaOutlined.js.map