import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgAppleOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M64.74 6.25a15.625 15.625 0 00-13.25 7.344l-2.486 3.979a28.112 28.112 0 00-4.117-5.23l-2.052-2.053a3.125 3.125 0 10-4.42 4.42l2.053 2.052a21.875 21.875 0 016.407 15.468v1.128l-8.45-2.646a15.248 15.248 0 00-16.342 4.875c-11.411 13.898-10.61 34.138 1.863 47.09l5.424 5.633a13.405 13.405 0 0013.417 3.569l6.145-1.797a9.376 9.376 0 015.26 0l5.465 1.598a13.893 13.893 0 0014.423-4.267l5.064-5.877C90.05 68.878 90.907 50.41 81.22 36.796a15.566 15.566 0 00-17.335-5.83l-9.52 2.983a9.377 9.377 0 01-1.24.297V32.23c0-2.462-.323-4.89-.945-7.23h5.633c4.918 0 9.549-2.316 12.5-6.25l5.624-7.5a3.125 3.125 0 00-2.5-5h-8.696zm-7.95 10.656a9.375 9.375 0 017.95-4.406h2.448L65.311 15a9.375 9.375 0 01-7.5 3.75h-2.174l1.153-1.844zM76.128 40.42a9.315 9.315 0 00-10.374-3.489l-9.52 2.982c-3.041.952-6.3.952-9.34 0l-10.336-3.237a8.998 8.998 0 00-9.644 2.877c-9.399 11.448-8.74 28.12 1.535 38.79l5.424 5.632a7.155 7.155 0 007.161 1.905l6.146-1.797a15.625 15.625 0 018.767 0l5.464 1.598a7.643 7.643 0 007.935-2.347l5.064-5.878c9.028-10.478 9.737-25.766 1.718-37.036z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgAppleOutlined);
MemoForwardRef.displayName = "Apple";
export default withSystemIcon(MemoForwardRef, "SvgAppleOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=AppleOutlined.js.map