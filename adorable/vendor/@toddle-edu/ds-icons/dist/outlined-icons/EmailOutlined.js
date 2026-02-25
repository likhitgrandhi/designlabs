import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgEmailOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M6.25 21.875a9.375 9.375 0 019.375-9.375h68.75a9.375 9.375 0 019.375 9.375v50c0 8.63-6.996 15.625-15.625 15.625h-56.25c-8.63 0-15.625-6.996-15.625-15.625v-50zm6.25 50V23.169L39.33 50 13.416 75.915a9.332 9.332 0 01-.915-4.04zm5.333 8.461a9.338 9.338 0 004.042.914h56.25a9.338 9.338 0 004.042-.914L56.239 54.41a9.376 9.376 0 01-12.478 0L17.833 80.336zm28.144-32.529l1.813 1.814a3.125 3.125 0 004.42 0l1.812-1.813a1.553 1.553 0 01.037-.036L83.08 18.75H16.919l29.024 29.023.017.017.017.017zM60.67 50l25.915 25.915a9.332 9.332 0 00.915-4.04V23.17L60.67 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgEmailOutlined);
MemoForwardRef.displayName = "Email";
export default withSystemIcon(MemoForwardRef, "SvgEmailOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=EmailOutlined.js.map