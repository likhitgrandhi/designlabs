import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgWorkbookFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M28.363 36.782L44.49 11.697c2.578-4.011 8.442-4.011 11.02 0l16.126 25.085c2.803 4.36-.327 10.093-5.51 10.093H33.874c-5.183 0-8.313-5.733-5.51-10.093zM9.375 59.676a6.55 6.55 0 016.55-6.55h24.4a6.55 6.55 0 016.55 6.55v24.398a6.55 6.55 0 01-6.55 6.551h-24.4a6.55 6.55 0 01-6.55-6.55V59.675zM71.875 90.625c10.355 0 18.75-8.394 18.75-18.75 0-10.355-8.395-18.75-18.75-18.75s-18.75 8.395-18.75 18.75c0 10.356 8.395 18.75 18.75 18.75z" })));
});
const MemoForwardRef = React.memo(SvgWorkbookFilled);
MemoForwardRef.displayName = "Workbook";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=WorkbookFilled.js.map