import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgHeadingTwoOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { d: "M12.5 18.75a3.125 3.125 0 10-6.25 0v62.5a3.125 3.125 0 106.25 0V53.125H50V81.25a3.125 3.125 0 106.25 0v-62.5a3.125 3.125 0 10-6.25 0v28.125H12.5V18.75zM70.028 53.538c.988-1.997 2.454-3.598 4.397-4.803 1.943-1.24 4.192-1.86 6.748-1.86 1.568 0 3.068.224 4.5.672a11.129 11.129 0 013.885 2.066 9.499 9.499 0 012.658 3.357c.682 1.309 1.023 2.84 1.023 4.597 0 1.17-.154 2.273-.46 3.306a12.49 12.49 0 01-1.278 2.84 16.262 16.262 0 01-1.841 2.583 28.634 28.634 0 01-2.25 2.325L76.981 78.693h13.65c.648 0 1.176.103 1.585.31.41.207.733.465.972.775.238.275.392.585.46.93.068.31.102.585.102.826s-.034.534-.102.878c-.068.31-.222.62-.46.93-.239.275-.563.517-.972.723-.409.207-.937.31-1.585.31h-17.74c-.92 0-1.653-.103-2.198-.31-.546-.241-.972-.534-1.278-.878a3.008 3.008 0 01-.563-1.085 5.662 5.662 0 01-.102-.981c0-.551.12-1.12.358-1.705.272-.585.852-1.308 1.738-2.17L83.167 64.85c1.125-1.102 2.011-2.204 2.659-3.306.681-1.136 1.022-2.427 1.022-3.873 0-1.722-.562-3.082-1.687-4.081-1.09-1.033-2.454-1.55-4.09-1.55-2.522 0-4.38 1.326-5.572 3.978-.341.723-.784 1.29-1.33 1.704-.511.413-1.09.62-1.738.62-.818 0-1.517-.258-2.096-.775-.545-.55-.818-1.257-.818-2.118 0-.344.051-.671.153-.981a5.86 5.86 0 01.358-.93z" })));
});
const MemoForwardRef = React.memo(SvgHeadingTwoOutlined);
MemoForwardRef.displayName = "HeadingTwo";
export default withSystemIcon(MemoForwardRef, "SvgHeadingTwoOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=HeadingTwoOutlined.js.map