import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgPillFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("g", { clipPath: "url(#PillFilled_svg__clip0_5288_1440)" },
            React.createElement("path", { d: "M18.555 21.5l-8-8-3.071 3.11a5.522 5.522 0 00-.014 7.75 5.52 5.52 0 007.619.24l3.466-3.1z" }),
            React.createElement("path", { d: "M20.656 21.557l-4.606 4.12a6.966 6.966 0 01-9.362-.062l-.248-.241a6.966 6.966 0 01.017-9.778l4.093-4.146 10.106 10.107zM8.511 17.624a4.078 4.078 0 00-.01 5.724l.145.14a4.077 4.077 0 005.48.037l2.328-2.084-5.894-5.893-2.049 2.076zM13.556 10.5l8 8 3.328-3.51a5.517 5.517 0 00-.065-7.663 5.516 5.516 0 00-7.703-.157l-3.56 3.33z" }),
            React.createElement("path", { d: "M11.478 10.466l4.652-4.35a6.961 6.961 0 019.466-.047l.254.244a6.962 6.962 0 01.08 9.671l-4.348 4.586-10.104-10.104zm12.358 3.532a4.073 4.073 0 00-.047-5.658l-.149-.143a4.072 4.072 0 00-5.537.027l-2.47 2.31 5.896 5.897 2.307-2.433z" })),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: "PillFilled_svg__clip0_5288_1440" },
                React.createElement("path", { d: "M0 0h32v32H0z" })))));
});
const MemoForwardRef = React.memo(SvgPillFilled);
MemoForwardRef.displayName = "Pill";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=PillFilled.js.map