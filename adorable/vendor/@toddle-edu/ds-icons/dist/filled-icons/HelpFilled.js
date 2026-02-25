import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgHelpFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 50C6.25 25.837 25.837 6.25 50 6.25c24.162 0 43.75 19.587 43.75 43.75 0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50zM50 31.25a6.25 6.25 0 00-6.25 6.25 3.125 3.125 0 11-6.25 0C37.5 30.596 43.096 25 50 25s12.5 5.596 12.5 12.5c0 3.987-1.87 7.54-4.769 9.823-1.349 1.063-2.553 2.08-3.425 3.152-.857 1.055-1.181 1.906-1.181 2.65v3.125a3.125 3.125 0 11-6.25 0v-3.125c0-2.708 1.22-4.917 2.582-6.593 1.35-1.66 3.044-3.045 4.406-4.118A6.25 6.25 0 0050 31.25zm-4.688 39.063a4.688 4.688 0 109.376 0 4.688 4.688 0 00-9.376 0z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgHelpFilled);
MemoForwardRef.displayName = "Help";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=HelpFilled.js.map