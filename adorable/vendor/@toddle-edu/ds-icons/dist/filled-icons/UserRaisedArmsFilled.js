import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgUserRaisedArmsFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16 2c7.732 0 14 6.268 14 14s-6.268 14-14 14S2 23.732 2 16 8.268 2 16 2zm-5.214 9.215c-.426-.204-.965.034-1.204.532s-.086 1.067.34 1.272l5.163 2.768V17.5l-4.793 4.793a1 1 0 001.414 1.414L16 19.414l4.293 4.293a1.001 1.001 0 001.415-1.414l-4.622-4.622v-1.855l4.639-2.81c.392-.212.497-.779.234-1.264s-.796-.706-1.188-.493L16.11 14.07l-5.325-2.855zM16.17 8a2 2 0 100 4 2 2 0 000-4z" })));
});
const MemoForwardRef = React.memo(SvgUserRaisedArmsFilled);
MemoForwardRef.displayName = "UserRaisedArms";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=UserRaisedArmsFilled.js.map