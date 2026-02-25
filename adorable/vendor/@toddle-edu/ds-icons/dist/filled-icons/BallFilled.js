import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgBallFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M15 29.963c.33.023.664.037 1 .037h-1v-.037zM17 30h-1c.336 0 .67-.014 1-.037V30zm0-27.964c6.935.49 12.474 6.03 12.964 12.964H28c-7.18 0-13 5.82-13 13v1.963C8.065 29.473 2.526 23.935 2.036 17H4c7.18 0 13-5.82 13-13V2.036zM29.964 17c-.49 6.935-6.03 12.473-12.964 12.963V28c0-6.075 4.925-11 11-11h1.964zM30 17h-.036a14.206 14.206 0 000-2H30v2zM2.036 15a14.2 14.2 0 000 2H2v-2h.036zM15 4c0 6.075-4.925 11-11 11H2.036C2.526 8.065 8.066 2.526 15 2.036V4zm2-1.964a14.2 14.2 0 00-2 0V2h2v.036z" })));
});
const MemoForwardRef = React.memo(SvgBallFilled);
MemoForwardRef.displayName = "Ball";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=BallFilled.js.map