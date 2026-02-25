import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgUserShieldFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { clipPath: "url(#UserShieldFilled_svg__clip0_5288_3164)" },
            React.createElement("path", { d: "M15.541 2.112a3.002 3.002 0 011.275.04l10 2.5a3 3 0 012.273 2.91v5.771a17.001 17.001 0 01-10.462 15.693l-2.153.897a1.002 1.002 0 01-.77 0l-2.153-.897A17.001 17.001 0 013.088 13.333V7.562a3 3 0 012.273-2.91l10-2.5.18-.04zM16 15.5c-2.57 0-4.835 1.266-5.887 3.163l-.097.186c-.348.694-.188 1.39.236 1.884.41.476 1.061.767 1.748.767h8c.687 0 1.338-.29 1.748-.767.398-.463.564-1.104.296-1.754l-.06-.13c-1.003-2-3.332-3.349-5.984-3.349zm.059-7.125a3.125 3.125 0 100 6.25 3.125 3.125 0 000-6.25z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "UserShieldFilled_svg__clip0_5288_3164" },
                React.createElement("path", { d: "M0 0h32v32H0z" })))));
});
const MemoForwardRef = React.memo(SvgUserShieldFilled);
MemoForwardRef.displayName = "UserShield";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=UserShieldFilled.js.map