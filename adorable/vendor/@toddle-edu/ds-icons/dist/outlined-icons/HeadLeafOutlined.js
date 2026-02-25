import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHeadLeafOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M15.926 2C11.189 2 7.998 4.319 5.92 7.782c-1.166 1.944-1.409 4.37-1.006 6.647.374 2.111 1.321 4.19 2.736 5.762l-.78 5.857a1.962 1.962 0 001.56 2.183l7.91 1.582a1.963 1.963 0 002.248-1.303l.467-1.399h2.168a3.89 3.89 0 003.888-3.888v-2.17l.378-.125a2.926 2.926 0 001.85-3.701l-1.265-3.798c-.002-1.053-.053-3.05-1.034-5.504C23.891 5.052 20.622 2 15.926 2zm7.185 21.223a1.89 1.89 0 01-1.888 1.888h-2.89l-.158.013a1 1 0 00-.79.67l-.684 2.052-7.844-1.57.838-6.292a1.002 1.002 0 00-.284-.84c-1.28-1.28-2.185-3.131-2.527-5.064-.343-1.937-.104-3.843.752-5.27C9.409 5.856 11.996 4 15.926 4c3.778 0 6.373 2.458 7.257 4.668.89 2.227.891 3.999.891 4.925a1 1 0 00.051.316l1.317 3.95a.926.926 0 01-.585 1.171l-1.062.355a1 1 0 00-.684.948v2.89z" }),
        React.createElement("path", { d: "M15.996 12.738a1 1 0 00-1.414 0l-3.556 3.555a1 1 0 101.414 1.414l3.556-3.555a1 1 0 000-1.414z" }),
        React.createElement("path", { d: "M19.733 8c-2.544 0-4.432.263-5.793.736-1.363.474-2.308 1.201-2.745 2.195-.436.99-.262 2.009.094 2.839.356.83.935 1.58 1.514 2.16a1 1 0 001.414-1.414c-.458-.458-.863-1.004-1.09-1.535-.228-.531-.236-.939-.101-1.245.133-.303.51-.742 1.571-1.111 1.064-.37 2.702-.625 5.136-.625a1 1 0 100-2z" }),
        React.createElement("path", { d: "M20.733 9a1 1 0 10-2 0c0 2.434-.255 4.072-.625 5.136-.369 1.061-.809 1.438-1.111 1.571-.306.135-.714.127-1.245-.1-.531-.228-1.077-.633-1.535-1.091a1 1 0 10-1.414 1.414c.58.579 1.33 1.158 2.16 1.514.83.356 1.849.53 2.84.094.993-.437 1.72-1.382 2.194-2.745.473-1.36.736-3.25.736-5.793z" })));
});
const MemoForwardRef = React.memo(SvgHeadLeafOutlined);
MemoForwardRef.displayName = "HeadLeaf";
export default withSystemIcon(MemoForwardRef, "SvgHeadLeafOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HeadLeafOutlined.js.map