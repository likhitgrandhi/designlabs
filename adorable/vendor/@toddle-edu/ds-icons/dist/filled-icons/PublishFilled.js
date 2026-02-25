import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPublishFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M10.502 14.422L3.27 6.682A1 1 0 014 5h24a1 1 0 01.866 1.5l-12 20.785a1 1 0 01-1.823-.21l-3.085-10.132c.115-.034.229-.081.338-.144l9.526-5.5a1.5 1.5 0 10-1.5-2.598l-9.526 5.5a1.496 1.496 0 00-.294.22z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgPublishFilled);
MemoForwardRef.displayName = "Publish";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PublishFilled.js.map