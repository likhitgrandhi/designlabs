import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgYouTubeBrand = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#FF0209", d: "M25.672 25.916c-.667.073-1.35.085-2.004.084-5.104-.005-10.208-.01-15.311-.013-1.606 0-3.355-.052-4.596-1.072-1.398-1.153-1.69-3.153-1.803-4.962a64.618 64.618 0 01-.04-7.446c.07-1.362.194-2.757.781-3.99.422-.886 1.125-1.682 2.025-2.1 1.046-.486 2.14-.4 3.267-.401l8.088-.008L24.489 6c1.325 0 2.746.027 3.827.793 1.395.988 1.774 2.867 1.949 4.568.322 3.131.327 6.296.012 9.428-.13 1.291-.347 2.656-1.198 3.636-.843.972-2.094 1.347-3.405 1.49l-.002.002z" }),
        React.createElement("path", { fill: "#fff", d: "M20.734 16.002l-7.607-4.394v8.785l7.607-4.391z" })));
});
const MemoForwardRef = React.memo(SvgYouTubeBrand);
MemoForwardRef.displayName = "YouTube";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=YouTubeBrand.js.map