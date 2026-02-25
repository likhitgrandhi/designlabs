import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPuzzlePiecesOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16 3a1 1 0 011 1v3.007a2.993 2.993 0 110 5.985V16a1 1 0 01-1 1h-4.286a1 1 0 01-.908-1.417l.098-.217a.995.995 0 10-1.808 0l.098.217A1 1 0 018.286 17H4a1 1 0 01-1-1V8a5 5 0 015-5h8zM5 15h2.007a2.993 2.993 0 115.986 0H15v-3.286a1 1 0 011.417-.908l.217.098a.995.995 0 100-1.808l-.217.098A1 1 0 0115 8.286V5H8a3 3 0 00-3 3v7z" }),
        React.createElement("path", { d: "M29 16a1 1 0 01-1 1h-3.007a2.994 2.994 0 11-5.985 0H16a1 1 0 01-1-1v-4.286a1 1 0 011.417-.908l.217.098a.995.995 0 100-1.808l-.217.098A1 1 0 0115 8.286V4a1 1 0 011-1h8a5 5 0 015 5v8zM17 5v2.007a2.993 2.993 0 110 5.985V15h3.286a1 1 0 01.908 1.417l-.098.217a.995.995 0 101.808 0l-.098-.217A1 1 0 0123.714 15H27V8a3 3 0 00-3-3h-7z" }),
        React.createElement("path", { d: "M3 16a1 1 0 011-1h3.007a2.993 2.993 0 115.986 0H16a1 1 0 011 1v4.286a1 1 0 01-1.417.908l-.217-.098a.995.995 0 100 1.808l.217-.098a1 1 0 011.417.908V28a1 1 0 01-1 1H8a5 5 0 01-5-5v-8zm12 11v-2.007a2.994 2.994 0 110-5.986V17h-3.286a1 1 0 01-.908-1.417l.098-.217a.995.995 0 10-1.808 0l.098.217A1 1 0 018.286 17H5v7a3 3 0 003 3h7z" }),
        React.createElement("path", { d: "M16 29a1 1 0 01-1-1v-3.007a2.994 2.994 0 110-5.986V16a1 1 0 011-1h4.286a1 1 0 01.908 1.417l-.098.217a.995.995 0 101.808 0l-.098-.217A1 1 0 0123.714 15H28a1 1 0 011 1v8a5 5 0 01-5 5h-8zm11-12h-2.007a2.994 2.994 0 11-5.985 0H17v3.286a1 1 0 01-1.417.908l-.217-.098a.995.995 0 100 1.808l.217-.098a1 1 0 011.417.908V27h7a3 3 0 003-3v-7z" })));
});
const MemoForwardRef = React.memo(SvgPuzzlePiecesOutlined);
MemoForwardRef.displayName = "PuzzlePieces";
export default withSystemIcon(MemoForwardRef, "SvgPuzzlePiecesOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PuzzlePiecesOutlined.js.map