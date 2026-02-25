import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgCaretDownFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M52.21 60.29l17.455-17.455c1.969-1.969.575-5.335-2.21-5.335h-34.91c-2.785 0-4.179 3.366-2.21 5.335L47.79 60.29a3.125 3.125 0 004.42 0z" })));
});
const MemoForwardRef = React.memo(SvgCaretDownFilled);
MemoForwardRef.displayName = "CaretDown";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=CaretDownFilled.js.map