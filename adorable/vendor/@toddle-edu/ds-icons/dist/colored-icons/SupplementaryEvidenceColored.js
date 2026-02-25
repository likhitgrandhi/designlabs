import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgSupplementaryEvidenceColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#A34915", d: "M7.08 20.78c-.34-.3-.64-.38-.9-.38-.68 0-1.18.54-1.18 1.18 0 .3.12.68.56 1.04.96.84 2.42 1.26 3.88 1.26 2.78 0 5.16-1.48 5.16-4.52 0-2.78-2.32-3.58-4.14-4.14-1.6-.5-2.7-.88-2.7-2.18 0-1.38 1.34-1.94 2.5-1.94.54 0 1.18.16 1.9.66.42.3.62.32.84.32.64 0 1.1-.5 1.1-1.1 0-.34-.12-.7-.62-1.06-.8-.6-1.98-.92-3.12-.92-2.54 0-5.16 1.28-5.16 4.16 0 2.64 1.86 3.48 3.58 4.02 1.78.56 3.26.98 3.26 2.46 0 1.52-1.38 2.1-2.56 2.1-.84 0-1.7-.34-2.4-.96zM25.124 17.28c1.06 0 1.2-.74 1.2-1.06 0-.32-.14-1.06-1.2-1.06h-5.48v-3.6h5.8c1.08 0 1.24-.76 1.24-1.1 0-.34-.16-1.1-1.24-1.1h-6.82c-1.02 0-1.5.48-1.5 1.5v11.16c0 1.02.48 1.5 1.5 1.5h7.2c1.06 0 1.22-.76 1.22-1.12 0-.36-.16-1.12-1.22-1.12h-6.18v-4h5.48z" })));
});
const MemoForwardRef = React.memo(SvgSupplementaryEvidenceColored);
MemoForwardRef.displayName = "SupplementaryEvidence";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=SupplementaryEvidenceColored.js.map