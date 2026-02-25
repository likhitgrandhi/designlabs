import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
const SvgSettingsFilled = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M41.98 10.52c3.83-5.693 12.21-5.693 16.04 0l3.892 5.783a3.418 3.418 0 003.492 1.446l6.84-1.337c6.736-1.317 12.66 4.608 11.344 11.343l-1.337 6.841a3.418 3.418 0 001.446 3.492l5.783 3.891c5.693 3.832 5.693 12.21 0 16.042l-5.783 3.892a3.418 3.418 0 00-1.446 3.491l1.337 6.84c1.317 6.736-4.608 12.66-11.343 11.344l-6.841-1.337a3.418 3.418 0 00-3.491 1.446L58.02 89.48c-3.832 5.693-12.21 5.693-16.042 0l-3.892-5.783a3.418 3.418 0 00-3.491-1.446l-6.84 1.337c-6.736 1.317-12.66-4.608-11.344-11.343l1.337-6.841a3.418 3.418 0 00-1.446-3.491L10.52 58.02c-5.693-3.832-5.693-12.21 0-16.042l5.783-3.892a3.418 3.418 0 001.446-3.491l-1.337-6.84c-1.317-6.736 4.608-12.66 11.343-11.344l6.841 1.337a3.418 3.418 0 003.492-1.446l3.891-5.783zM62.5 50c0 6.904-5.596 12.5-12.5 12.5S37.5 56.904 37.5 50 43.096 37.5 50 37.5 62.5 43.096 62.5 50z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgSettingsFilled);
MemoForwardRef.displayName = "Settings";
export default withSystemIcon(MemoForwardRef);
//# sourceMappingURL=SettingsFilled.js.map