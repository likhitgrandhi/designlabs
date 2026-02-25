import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgPublishOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M19.698 21.875l19.676 21.052 36.463-21.052H19.698zm59.264 5.413L42.5 48.34l8.394 27.566 28.07-48.618zM36.008 48.479L10.217 20.884a3.125 3.125 0 012.283-5.259h75a3.125 3.125 0 012.706 4.688l-37.5 64.951a3.125 3.125 0 01-5.696-.652L36.008 48.48z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPublishOutlined);
MemoForwardRef.displayName = "Publish";
export default withSystemIcon(MemoForwardRef, "SvgPublishOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=PublishOutlined.js.map