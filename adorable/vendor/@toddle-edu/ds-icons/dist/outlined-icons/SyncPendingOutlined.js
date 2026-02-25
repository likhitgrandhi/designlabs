import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgSyncPendingOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M6.236 7.064a1.001 1.001 0 011.29.584l1.409 3.743a1 1 0 01-1.873.705l-.596-1.584c-2.805 4.86-1.5 11.146 3.167 14.458a10.972 10.972 0 008.821 1.753l.284-.069.1-.02a1 1 0 01.495 1.927l-.098.03-.336.081a12.97 12.97 0 01-10.423-2.07c-5.414-3.843-7-11.07-3.924-16.766l-1.354.51a1 1 0 01-.705-1.872l3.743-1.41zm6.527-3.655a12.975 12.975 0 0110.76 1.99c5.36 3.803 6.966 10.925 4.012 16.594l1.1-.392a1 1 0 11.673 1.883l-3.768 1.345a1 1 0 01-1.277-.607l-1.345-3.766a1 1 0 011.884-.673l.653 1.83c2.902-4.876 1.618-11.242-3.09-14.584a10.974 10.974 0 00-9.105-1.683 1 1 0 01-.497-1.937zM16 20.227a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0-11a1 1 0 011 1v7a1 1 0 01-2 0v-7a1 1 0 011-1z" })));
});
const MemoForwardRef = React.memo(SvgSyncPendingOutlined);
MemoForwardRef.displayName = "SyncPending";
export default withSystemIcon(MemoForwardRef, "SvgSyncPendingOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=SyncPendingOutlined.js.map