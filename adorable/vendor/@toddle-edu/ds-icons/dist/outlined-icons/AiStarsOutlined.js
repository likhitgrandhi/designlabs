import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAiStarsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M12.063 9.534c.322-.87 1.552-.87 1.875 0l1.665 4.5a4 4 0 002.363 2.364l4.5 1.665c.87.322.87 1.552 0 1.875l-4.5 1.665-.202.08a4 4 0 00-2.161 2.283l-1.665 4.5-.07.152c-.376.667-1.36.667-1.735 0l-.07-.152-1.665-4.5a4 4 0 00-2.161-2.282l-.203-.081-4.5-1.666c-.87-.322-.87-1.552 0-1.875l4.5-1.665a4 4 0 002.283-2.16l.08-.203 1.666-4.5zm.21 5.194a6.001 6.001 0 01-3.24 3.423l-.305.122L6.76 19l1.967.728.304.12a6.001 6.001 0 013.24 3.425L13 25.238l.728-1.965.12-.305a6 6 0 013.425-3.24L19.238 19l-1.965-.727a6 6 0 01-3.424-3.24l-.121-.305L13 12.76l-.727 1.967zM23.547 14.521l-.04.09a.584.584 0 01-1.013 0l-.04-.09-.175-.47.721.267.72-.266-.173.47zM22.453 3.48a.583.583 0 011.094 0l.599 1.618a4.67 4.67 0 002.758 2.758l1.148.424.267.721-.267.72-1.148.425-.237.096a4.667 4.667 0 00-2.521 2.662l-.426 1.149-.72.266-.72-.266-.425-1.149a4.667 4.667 0 00-2.522-2.662l-.236-.095-1.618-.6a.583.583 0 010-1.093l.469-.174 1.149-.424a4.668 4.668 0 002.662-2.522l.096-.236.598-1.618zM23 6.74A6.414 6.414 0 0120.74 9 6.415 6.415 0 0123 11.259 6.414 6.414 0 0125.26 9 6.415 6.415 0 0123 6.74zm5.522 1.713a.583.583 0 010 1.094l-.47.173.267-.72-.267-.72.47.173z" })));
});
const MemoForwardRef = React.memo(SvgAiStarsOutlined);
MemoForwardRef.displayName = "AiStars";
export default withSystemIcon(MemoForwardRef, "SvgAiStarsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AiStarsOutlined.js.map