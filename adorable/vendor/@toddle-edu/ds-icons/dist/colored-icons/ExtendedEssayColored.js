import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgExtendedEssayColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#93355A", d: "M13 16.92c1.06 0 1.2-.74 1.2-1.06 0-.32-.14-1.06-1.2-1.06H7.52v-3.6h5.8c1.08 0 1.24-.76 1.24-1.1 0-.34-.16-1.1-1.24-1.1H6.5C5.48 9 5 9.48 5 10.5v11.16c0 1.02.48 1.5 1.5 1.5h7.2c1.06 0 1.22-.76 1.22-1.12 0-.36-.16-1.12-1.22-1.12H7.52v-4H13zM25.207 16.92c1.06 0 1.2-.74 1.2-1.06 0-.32-.14-1.06-1.2-1.06h-5.48v-3.6h5.8c1.08 0 1.24-.76 1.24-1.1 0-.34-.16-1.1-1.24-1.1h-6.82c-1.02 0-1.5.48-1.5 1.5v11.16c0 1.02.48 1.5 1.5 1.5h7.2c1.06 0 1.22-.76 1.22-1.12 0-.36-.16-1.12-1.22-1.12h-6.18v-4h5.48z" })));
});
const MemoForwardRef = React.memo(SvgExtendedEssayColored);
MemoForwardRef.displayName = "ExtendedEssay";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=ExtendedEssayColored.js.map