import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgGraduationCapOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M51.47 6.618a3.125 3.125 0 00-2.94 0l-46.876 25a3.125 3.125 0 000 5.514l9.284 4.951v23.542c0 .798.305 1.566.853 2.146l2.632 2.786a50.656 50.656 0 0033.98 15.79 22.27 22.27 0 003.316-.063 55.727 55.727 0 0012.639-2.692c1.04 4.045 4.71 7.033 9.08 7.033a9.375 9.375 0 009.374-9.375 9.34 9.34 0 00-2.37-6.231 54.872 54.872 0 007.403-6.842l.416-.462a3.125 3.125 0 00.802-2.09V42.083l9.283-4.95a3.125 3.125 0 000-5.515l-46.875-25zm18.842 65.79V52.084l-18.841 10.05c-.92.49-2.022.49-2.942 0L17.187 45.416v18.965l1.78 1.883a44.405 44.405 0 0029.786 13.841 16 16 0 002.383-.045c4.9-.459 9.68-1.649 14.179-3.495a9.405 9.405 0 014.997-4.157zm12.5-7.987a48.662 48.662 0 01-6.25 5.697V48.75l6.25-3.333V64.42zM51.47 31.617l21.968 11.716 16.796-8.958L50 12.917 9.766 34.375 50 55.833l16.797-8.958-18.268-9.743a3.125 3.125 0 112.941-5.514zM70.313 81.25a3.125 3.125 0 116.25 0 3.125 3.125 0 01-6.25 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGraduationCapOutlined);
MemoForwardRef.displayName = "GraduationCap";
export default withSystemIcon(MemoForwardRef, "SvgGraduationCapOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=GraduationCapOutlined.js.map