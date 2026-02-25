import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPageAPlusFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M24 2a5 5 0 015 5v18a5 5 0 01-5 5H8a5 5 0 01-5-5V7a5 5 0 015-5h16zm-9.658 10.758c-.544-1.105-2.14-1.105-2.684 0l-.05.114-2.537 6.34a1 1 0 001.858.742l.248-.623.023.002h3.6l.022-.002.25.623.042.094a1 1 0 001.848-.74l-.033-.096-2.536-6.34-.051-.114zM20 13a1 1 0 00-1 1v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1v-1a1 1 0 00-1-1zm-5.977 4.333h-2.046L13 14.774l1.023 2.559z" })));
});
const MemoForwardRef = React.memo(SvgPageAPlusFilled);
MemoForwardRef.displayName = "PageAPlus";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PageAPlusFilled.js.map