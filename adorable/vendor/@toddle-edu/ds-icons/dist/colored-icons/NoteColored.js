import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgNoteColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FFAB00", d: "M9 10a1 1 0 011-1h12a1 1 0 110 2H10a1 1 0 01-1-1zM10 14a1 1 0 100 2h8a1 1 0 100-2h-8z" }),
        React.createElement("path", { fill: "#FFAB00", fillRule: "evenodd", d: "M29 8a5 5 0 00-5-5H8a5 5 0 00-5 5v16a5 5 0 005 5h12l.05-.001a1 1 0 00.657-.292l8-8A1 1 0 0029 20V8zM5 24a3 3 0 003 3h11v-5a3 3 0 013-3h5V8a3 3 0 00-3-3H8a3 3 0 00-3 3v16zm20.586-3H22a1 1 0 00-1 1v3.586L25.586 21z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgNoteColored);
MemoForwardRef.displayName = "Note";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=NoteColored.js.map