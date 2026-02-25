import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSpannerOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M14.25 23.295a3.125 3.125 0 012.828.854L28.36 35.43l5.236-1.835 1.835-5.236-11.282-11.282a3.125 3.125 0 011.029-5.103c8.277-3.378 18.053-1.89 24.679 4.736 5.122 5.123 7.03 11.994 6.084 18.64-.38 2.68.145 4.825 1.354 6.035l25.407 25.406c4.353 4.353 4.095 11.38-.217 15.693-4.313 4.313-11.34 4.57-15.693.217L41.385 57.295c-1.209-1.209-3.355-1.735-6.035-1.353-6.645.945-13.517-.963-18.639-6.085-6.626-6.626-8.114-16.402-4.737-24.68a3.125 3.125 0 012.276-1.882zm2.3 9.165c-.445 4.728 1.098 9.495 4.58 12.977 3.615 3.615 8.47 5.01 13.34 4.317 3.625-.516 8.15-.063 11.335 3.122L71.21 78.283c1.754 1.753 4.821 1.816 6.855-.217 2.033-2.034 1.97-5.101.216-6.855L52.876 45.805c-3.186-3.185-3.638-7.71-3.122-11.334.692-4.871-.702-9.726-4.317-13.34-3.482-3.483-8.25-5.026-12.977-4.581l8.779 8.78c.85.848 1.137 2.109.74 3.242l-2.981 8.51a3.125 3.125 0 01-1.917 1.916l-8.509 2.98a3.125 3.125 0 01-3.243-.739l-8.78-8.78z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSpannerOutlined);
MemoForwardRef.displayName = "Spanner";
export default withSystemIcon(MemoForwardRef, "SvgSpannerOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SpannerOutlined.js.map