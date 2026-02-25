import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgTwoDiamondsOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M9.935 14.675a1 1 0 011.285 1.518l-.075.07-5.239 4.434a.242.242 0 00.023.387l9.936 6.625a.243.243 0 00.27 0l9.812-6.543.047-.04a.243.243 0 00.005-.318l-.045-.04-5.535-3.955-.08-.063a1 1 0 011.156-1.62l.086.056 5.535 3.954.116.088a2.243 2.243 0 01-.056 3.518l-.12.084-9.812 6.543a2.244 2.244 0 01-2.488 0l-9.937-6.625a2.243 2.243 0 01-.205-3.578l5.24-4.434.081-.061z" }),
        React.createElement("path", { d: "M14.9 2.539a2.243 2.243 0 012.344.088l9.76 6.507a2.243 2.243 0 010 3.732l-9.76 6.507c-.706.47-1.613.5-2.344.088l-.144-.088-9.76-6.507a2.243 2.243 0 010-3.732l9.76-6.507.144-.088zm1.03 1.722l-.065.03-9.76 6.507a.243.243 0 000 .404l9.76 6.507a.243.243 0 00.27 0l9.76-6.507a.243.243 0 000-.404l-9.76-6.507a.243.243 0 00-.205-.03z" })));
});
const MemoForwardRef = React.memo(SvgTwoDiamondsOutlined);
MemoForwardRef.displayName = "TwoDiamonds";
export default withSystemIcon(MemoForwardRef, "SvgTwoDiamondsOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=TwoDiamondsOutlined.js.map