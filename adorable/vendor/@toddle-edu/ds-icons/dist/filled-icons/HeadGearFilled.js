import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgHeadGearFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M15.192 2c4.549 0 7.759 2.864 9 5.655l.114.27c.981 2.453 1.031 4.45 1.034 5.504l1.559 4.676a2.001 2.001 0 01-1.266 2.53l-1.411.47-1.066 4.47-.047.165a2 2 0 01-1.899 1.371h-2.89l-.466 1.399-.067.172a1.963 1.963 0 01-2.18 1.132L7.695 28.23l-.186-.046a1.963 1.963 0 01-1.39-1.947l.016-.19.781-5.857c-1.415-1.573-2.362-3.65-2.736-5.762-.378-2.134-.189-4.4.798-6.278l.208-.369C7.264 4.32 10.456 2 15.192 2zM15 6.5a1 1 0 00-1 1v.941a4.64 4.64 0 00-1.515.63l-.668-.668a1 1 0 00-1.415 1.415l.668.668A4.64 4.64 0 0010.444 12h-.94a1 1 0 100 2h.94c.12.546.335 1.056.627 1.513l-.668.669a1 1 0 001.415 1.414l.667-.668c.457.293.968.509 1.515.629v.943a1 1 0 002 0v-.942a4.635 4.635 0 001.517-.628l.666.666a1 1 0 101.414-1.414l-.666-.666c.293-.458.51-.968.63-1.516h.94a1 1 0 000-2h-.94a4.64 4.64 0 00-.63-1.517l.667-.665a1.001 1.001 0 00-1.414-1.415l-.667.666A4.638 4.638 0 0016 8.441V7.5a1 1 0 00-1-1zm.003 3.833a2.665 2.665 0 012.664 2.646v.04a2.667 2.667 0 11-2.664-2.687z" })));
});
const MemoForwardRef = React.memo(SvgHeadGearFilled);
MemoForwardRef.displayName = "HeadGear";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=HeadGearFilled.js.map