import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgUserArrowFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", null,
            React.createElement("path", { fillRule: "evenodd", d: "M23.117 16.076a1 1 0 011.09.217l5.5 5.5a1 1 0 010 1.414l-5.5 5.5A1 1 0 0122.5 28v-3.5a1 1 0 112 0v1.086l-8-2.379 8-3.793V20.5a1 1 0 11-2 0V17a1 1 0 01.617-.924z", clipRule: "evenodd" }),
            React.createElement("path", { fillRule: "evenodd", d: "M18 25.5a1 1 0 00-1 1 1 1 0 11-2 0 3 3 0 013-3h5.5a1 1 0 110 2H18z", clipRule: "evenodd" }),
            React.createElement("path", { fillRule: "evenodd", d: "M22 21.5a5 5 0 00-5 5 1 1 0 11-2 0 7 7 0 017-7h1.5a1 1 0 110 2H22z", clipRule: "evenodd" }),
            React.createElement("path", { d: "M9 10a7 7 0 119.985 6.334c.517.117 1.026.265 1.523.442-.005.074-.008.149-.008.224v.625c-4.257.714-7.5 4.416-7.5 8.875a2 2 0 001.297 1.873L14 28.5H7c-2.209 0-4.06-1.838-3.342-3.927a12.43 12.43 0 013.15-4.912 13.149 13.149 0 016.208-3.327A7.001 7.001 0 019 10z" }),
            React.createElement("path", { d: "M22.5 17.674V19.5H22a6.988 6.988 0 00-4.999 2.1A6.98 6.98 0 0015 26.5a1 1 0 102 0 1 1 0 011-1h4.5V28c0 .178.047.348.132.496 2.213-.13 5.573-3.448 4.868-5.496-.037-.108-.073-.21-.108-.306L24.5 25.585V24.5a1 1 0 00-1-1H18a5.006 5.006 0 013.996-2H23.5a1 1 0 001-1v-1.086l2.648 2.649c-.382-.898-.729-1.23-1.635-2.095l-.32-.307a12.954 12.954 0 00-2.693-1.987z" }))));
});
const MemoForwardRef = React.memo(SvgUserArrowFilled);
MemoForwardRef.displayName = "UserArrow";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=UserArrowFilled.js.map