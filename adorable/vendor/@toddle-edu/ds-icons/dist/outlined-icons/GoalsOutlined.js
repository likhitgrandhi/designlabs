import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgGoalsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M83.067 21.352A43.58 43.58 0 0193.75 50c0 24.162-19.588 43.75-43.75 43.75C25.837 93.75 6.25 74.162 6.25 50 6.25 25.837 25.837 6.25 50 6.25a43.58 43.58 0 0128.648 10.683l6.642-6.643a3.125 3.125 0 114.42 4.42l-6.643 6.642zM12.5 50c0-20.71 16.79-37.5 37.5-37.5a37.35 37.35 0 0124.215 8.866L65.33 30.25A24.892 24.892 0 0050 25c-13.807 0-25 11.193-25 25s11.193 25 25 25 25-11.193 25-25c0-5.777-1.96-11.097-5.25-15.33l8.885-8.885A37.351 37.351 0 0187.5 50c0 20.71-16.79 37.5-37.5 37.5S12.5 70.71 12.5 50zm48.364-15.284A18.665 18.665 0 0050 31.25c-10.355 0-18.75 8.395-18.75 18.75S39.645 68.75 50 68.75 68.75 60.355 68.75 50c0-4.05-1.284-7.8-3.466-10.864l-9.246 9.245a6.25 6.25 0 11-4.42-4.42l9.246-9.245z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgGoalsOutlined);
MemoForwardRef.displayName = "Goals";
export default withSystemIcon(MemoForwardRef, "SvgGoalsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=GoalsOutlined.js.map