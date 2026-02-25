import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMoveOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M44.622 12.5a4.433 4.433 0 00-4.433 4.433v47.239a3.125 3.125 0 01-5.752 1.692l-6.741-10.111a4.85 4.85 0 10-7.968 5.53l12.385 17.15A21.875 21.875 0 0049.847 87.5h7.566c12.081 0 21.875-9.794 21.875-21.875V54.832a3.252 3.252 0 01-.002-.108v-7.558a4.433 4.433 0 00-8.865-.092v7.65a3.125 3.125 0 11-6.251 0v-7.558-3.779a4.433 4.433 0 00-8.864-.092v9.54l-.001.076v1.813a3.125 3.125 0 11-6.25 0V43.387 16.933a4.433 4.433 0 00-4.433-4.433zm10.684 21.163v-16.73c0-5.9-4.783-10.683-10.684-10.683-5.9 0-10.683 4.783-10.683 10.683V53.85l-1.043-1.564c-3.478-5.218-10.585-6.52-15.688-2.876-5.007 3.577-6.15 10.544-2.547 15.533l12.386 17.149a28.125 28.125 0 0022.8 11.658h7.566c15.533 0 28.125-12.592 28.125-28.125V54.724h-.002v-7.558c0-5.9-4.783-10.683-10.683-10.683-2.131 0-4.117.624-5.783 1.699a10.68 10.68 0 00-9.332-5.479c-1.581 0-3.082.344-4.432.96z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgMoveOutlined);
MemoForwardRef.displayName = "Move";
export default withSystemIcon(MemoForwardRef, "SvgMoveOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MoveOutlined.js.map