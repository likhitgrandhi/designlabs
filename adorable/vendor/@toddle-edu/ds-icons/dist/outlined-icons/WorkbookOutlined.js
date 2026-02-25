import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgWorkbookOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M28.363 36.782L44.49 11.697c2.578-4.011 8.442-4.011 11.02 0l16.126 25.085c2.803 4.36-.327 10.093-5.51 10.093H33.874c-5.183 0-8.313-5.733-5.51-10.093zm5.258 3.38a.42.42 0 00-.052.104.14.14 0 00-.007.04c0 .029.008.09.048.163a.35.35 0 00.112.128.137.137 0 00.036.016.418.418 0 00.116.012h32.252a.418.418 0 00.116-.012.137.137 0 00.036-.016.35.35 0 00.112-.128.35.35 0 00.048-.164.14.14 0 00-.007-.039.42.42 0 00-.052-.104L50.253 15.077c-.05-.079-.085-.097-.1-.106A.335.335 0 0050 14.94a.335.335 0 00-.152.032c-.016.009-.05.027-.101.106L33.62 40.162zM15.926 53.125a6.55 6.55 0 00-6.551 6.551v24.398a6.55 6.55 0 006.55 6.551h24.4a6.55 6.55 0 006.55-6.55V59.675a6.55 6.55 0 00-6.55-6.55h-24.4zm24.398 6.25H15.926a.3.3 0 00-.301.301v24.398a.3.3 0 00.3.301h24.4a.3.3 0 00.3-.3V59.675a.3.3 0 00-.3-.3zM90.625 71.875c0 10.356-8.395 18.75-18.75 18.75s-18.75-8.394-18.75-18.75c0-10.355 8.395-18.75 18.75-18.75s18.75 8.395 18.75 18.75zm-6.25 0c0 6.904-5.596 12.5-12.5 12.5s-12.5-5.596-12.5-12.5c0-6.903 5.596-12.5 12.5-12.5s12.5 5.597 12.5 12.5z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgWorkbookOutlined);
MemoForwardRef.displayName = "Workbook";
export default withSystemIcon(MemoForwardRef, "SvgWorkbookOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=WorkbookOutlined.js.map