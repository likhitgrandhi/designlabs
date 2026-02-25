import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgRocketFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M40.625 90.625c0-1.726 1.4-3.125 3.125-3.125h12.5a3.125 3.125 0 110 6.25h-12.5a3.125 3.125 0 01-3.125-3.125zM25.114 49.162l-.012.047a3.126 3.126 0 00.058 1.78l9.375 28.124A3.125 3.125 0 0037.5 81.25h25c1.345 0 2.54-.86 2.965-2.137l9.374-28.125a3.126 3.126 0 00.06-1.779l-.013-.047-.034-.13-.132-.491a258.85 258.85 0 00-2.27-7.878c-1.462-4.784-3.463-10.804-5.541-15.39-2.612-5.764-6.88-11.681-10.056-15.707a8.675 8.675 0 00-13.706 0c-3.175 4.025-7.444 9.943-10.056 15.707-2.079 4.586-4.08 10.606-5.542 15.39a259.414 259.414 0 00-2.27 7.878l-.13.491-.035.13zM50 46.875a4.687 4.687 0 100-9.375 4.687 4.687 0 000 9.375z", clipRule: "evenodd" }),
        React.createElement("path", { d: "M84.657 59.397a3.125 3.125 0 00-5.76.527l-6.494 21.192a3.125 3.125 0 001.827 3.817l5.86 2.344a3.126 3.126 0 004.242-2.388l3.125-18.75a3.125 3.125 0 00-.31-1.956l-2.49-4.786zM15.172 59.789a3.125 3.125 0 015.931.135l6.494 21.192a3.125 3.125 0 01-1.827 3.817l-5.86 2.344a3.125 3.125 0 01-4.26-2.514l-2.345-18.75a3.124 3.124 0 01.158-1.439l1.71-4.785z" })));
});
const MemoForwardRef = React.memo(SvgRocketFilled);
MemoForwardRef.displayName = "Rocket";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=RocketFilled.js.map