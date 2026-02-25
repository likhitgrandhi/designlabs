import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgLeafFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M15 29.002v-7a1 1 0 112 0v7a1 1 0 01-2 0zM19.048 15.104a5.001 5.001 0 015-1.9l.374.092 3.655 1.044a1.5 1.5 0 01.788 2.343l-2 2.665-.143.184a6.001 6.001 0 01-6.306 1.986l-2.992-.855-.182-.065c-.06-.025-.041-.115.021-.132a.978.978 0 00.144-.05l4.5-2a1 1 0 00-.813-1.829l-4.5 2c-.05.022-.106-.027-.081-.075a1.3 1.3 0 01.017-.03l.106-.162 2.412-3.216zM7.953 13.204a5.001 5.001 0 014.999 1.9l2.412 3.216.106.162.032.06c.02.039-.027.078-.066.059l-.095-.04-5.5-2-.097-.03a1 1 0 00-.681 1.87l.095.04 5.5 2 .097.03c.057.014.074.096.02.12a2.936 2.936 0 01-.017.007l-.182.065-2.993.855a6.001 6.001 0 01-6.305-1.986l-.144-.184-1.999-2.665a1.5 1.5 0 01.788-2.343l3.655-1.044.375-.092zM14.919 2.795a1.501 1.501 0 012.162 0l.119.14 2.849 3.798.176.257a4 4 0 01.147 4.038l-.159.269-2.952 4.591c-.084.131-.261.058-.261-.098v-5.788a1 1 0 00-2 0v5.989c0 .078-.092.118-.143.058l-.12-.16-2.951-4.592a4.001 4.001 0 01.165-4.564l2.848-3.798.12-.14z" })));
});
const MemoForwardRef = React.memo(SvgLeafFilled);
MemoForwardRef.displayName = "Leaf";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=LeafFilled.js.map