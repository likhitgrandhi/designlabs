import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgGooglePhotosBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FBBC04", d: "M9.5 8.91a6.5 6.5 0 016.5 6.5V16H3.59a.59.59 0 01-.59-.59 6.5 6.5 0 016.5-6.5z" }),
        React.createElement("path", { fill: "#EA4335", d: "M23.09 9.5a6.5 6.5 0 01-6.5 6.5H16V3.59a.59.59 0 01.59-.59 6.5 6.5 0 016.5 6.5z" }),
        React.createElement("path", { fill: "#4285F4", d: "M22.5 23.09a6.5 6.5 0 01-6.5-6.5V16h12.41a.59.59 0 01.59.59 6.5 6.5 0 01-6.5 6.5z" }),
        React.createElement("path", { fill: "#34A853", d: "M8.91 22.5a6.5 6.5 0 016.5-6.5H16v12.41a.59.59 0 01-.59.59 6.5 6.5 0 01-6.5-6.5z" })));
});
const MemoForwardRef = React.memo(SvgGooglePhotosBrand);
MemoForwardRef.displayName = "GooglePhotos";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GooglePhotosBrand.js.map