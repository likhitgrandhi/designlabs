import * as React from "react";
import withSystemIcon from "../utils/withSystemIcon";
import * as BoldIconsModule from "../outlined-bold-icons";
import * as ExtraBoldIconsModule from "../outlined-extra-bold-icons";
const SvgMusicOutlined = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { d: "M16.5 25.75V24H14a2 2 0 000 4h.25a2.25 2.25 0 002.25-2.25zM28 20.5h-2a2 2 0 102 2v-2zm2 2a4 4 0 11-4-4h2V9.406l-9.5 3.305V25.75A4.25 4.25 0 0114.25 30H14a4 4 0 110-8h2.5v-9.289a2 2 0 011.343-1.889l9.5-3.304A2 2 0 0130 9.406V22.5z" }),
        React.createElement("path", { d: "M29.364 12.432l-11.5 4.5-.728-1.864 11.5-4.5.728 1.864zM9.5 16.75V15H7a2 2 0 000 4h.25a2.25 2.25 0 002.25-2.25zm2 0A4.25 4.25 0 017.25 21H7a4 4 0 110-8h2.5V4.2c0-2.042 2.699-2.772 3.727-1.009l1.625 2.785.98 1.47a1 1 0 11-1.664 1.109l-1-1.5-.017-.026-.015-.025L11.5 4.199V16.75z" })));
});
const MemoForwardRef = React.memo(SvgMusicOutlined);
MemoForwardRef.displayName = "Music";
export default withSystemIcon(MemoForwardRef, "SvgMusicOutlined", BoldIconsModule, ExtraBoldIconsModule);
//# sourceMappingURL=MusicOutlined.js.map