import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSyncCompleteOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M6.238 7.064a1 1 0 011.29.583l1.408 3.744a1 1 0 01-1.87.705l-.597-1.584c-2.806 4.86-1.503 11.146 3.165 14.459a10.971 10.971 0 008.821 1.752l.284-.069.1-.021a1 1 0 01.495 1.928l-.098.03-.336.08a12.97 12.97 0 01-10.424-2.07c-5.413-3.842-7-11.07-3.922-16.766l-1.354.51a1 1 0 01-.705-1.871l3.743-1.41zm6.525-3.656a12.976 12.976 0 0110.76 1.99c5.36 3.804 6.966 10.925 4.012 16.594l1.1-.391a1 1 0 01.672 1.883l-3.767 1.344a1 1 0 01-1.278-.605l-1.344-3.768a1 1 0 011.884-.672l.652 1.831c2.903-4.876 1.62-11.243-3.089-14.585a10.975 10.975 0 00-9.105-1.683 1 1 0 01-.497-1.938zm7.53 8.885a1 1 0 011.414 1.414l-7 7a1 1 0 01-1.414 0l-3-3a1 1 0 011.338-1.482l.076.068L14 18.586l6.293-6.293z" })));
});
const MemoForwardRef = React.memo(SvgSyncCompleteOutlined);
MemoForwardRef.displayName = "SyncComplete";
export default withSystemIcon(MemoForwardRef, "SvgSyncCompleteOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SyncCompleteOutlined.js.map