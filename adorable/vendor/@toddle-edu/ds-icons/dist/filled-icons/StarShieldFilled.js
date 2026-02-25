import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgStarShieldFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { clipPath: "url(#StarShieldFilled_svg__clip0_5288_2147)" },
            React.createElement("path", { d: "M15.541 2.112a3.002 3.002 0 011.275.04l10 2.5a3 3 0 012.273 2.91v5.77a17.001 17.001 0 01-10.462 15.693l-2.153.898a1.002 1.002 0 01-.77 0l-2.153-.898A17 17 0 013.089 13.333V7.56a3 3 0 012.272-2.91l10-2.5.18-.039zM16.195 10a1 1 0 00-1 1v3.216l-3.21-1.783-.091-.045a1 1 0 00-.966 1.74l.087.053 3.061 1.7-2.686 1.562a1 1 0 101.004 1.729l2.801-1.628V21a1 1 0 102 0v-3.385l2.82 1.566.091.045a1 1 0 00.966-1.739l-.087-.054-2.861-1.59 2.879-1.671a1 1 0 00-1.005-1.729l-2.803 1.627V11a1 1 0 00-1-1z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "StarShieldFilled_svg__clip0_5288_2147" },
                React.createElement("path", { d: "M0 0h32v32H0z" })))));
});
const MemoForwardRef = React.memo(SvgStarShieldFilled);
MemoForwardRef.displayName = "StarShield";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=StarShieldFilled.js.map