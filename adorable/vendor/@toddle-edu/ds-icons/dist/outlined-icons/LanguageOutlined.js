import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgLanguageOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 100 100", ref: svgRef }, props),
        React.createElement("path", { fillRule: "evenodd", d: "M35.938 12.5c1.725 0 3.124 1.4 3.124 3.125v5.664h20.313a3.125 3.125 0 110 6.25h-9.461a37.502 37.502 0 01-9.556 22.565c5.588 4.005 12.224 6.146 19.017 6.146.151 0 .3.01.445.032l6.135-12.27a3.125 3.125 0 015.59 0l18.75 37.5a3.125 3.125 0 11-5.59 2.796L80.88 76.66H56.62l-3.824 7.648a3.125 3.125 0 11-5.59-2.795l9.55-19.102c-7.277-.495-14.293-3.047-20.263-7.39-.26-.188-.517-.38-.772-.575A37.5 37.5 0 0112.5 62.5a3.125 3.125 0 110-6.25 31.251 31.251 0 0018.493-6.06 40.842 40.842 0 01-8.948-14.798 3.125 3.125 0 115.91-2.034 34.586 34.586 0 007.683 12.647 31.252 31.252 0 008.009-18.466H12.5a3.125 3.125 0 110-6.25h20.313v-5.664c0-1.726 1.399-3.125 3.124-3.125zm41.818 57.91L68.75 52.398 59.744 70.41h18.012z", clipRule: "evenodd" })));
});
const MemoForwardRef = React.memo(SvgLanguageOutlined);
MemoForwardRef.displayName = "Language";
export default withSystemIcon(MemoForwardRef, "SvgLanguageOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=LanguageOutlined.js.map