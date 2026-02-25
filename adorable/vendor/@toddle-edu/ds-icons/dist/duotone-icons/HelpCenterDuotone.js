var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
import { DuotoneIconShadeColorMap } from "../utils/helpers";
const SvgHelpCenterDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 33 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.light, fillRule: "evenodd", d: "M21.948 10.386a9 9 0 00-11.229 11.229 8.93 8.93 0 01-.988-.365c-.479-.21-1.41.02-2.353.253-1.112.273-2.242.552-2.67.122-.4-.402-.115-1.497.166-2.576.243-.93.482-1.848.275-2.299a9 9 0 1116.798-6.364z", clipRule: "evenodd" }),
        React.createElement("path", { fill: "#fff", d: "M10.333 19a9 9 0 0012.603 8.25c1.042-.456 4.23 1.17 5.022.375.747-.75-.888-3.901-.44-4.875A9 9 0 1010.333 19z" }),
        React.createElement("path", { fill: colorPair.dark, d: "M19.333 22.5a.5.5 0 101 0 .5.5 0 00-1 0zM18.833 17.5a1 1 0 111.618.786c-.218.172-.489.394-.704.66-.219.267-.414.62-.414 1.054v1a.5.5 0 001 0v-1c0-.119.052-.255.19-.424.139-.172.332-.334.547-.504a2 2 0 10-3.237-1.572.5.5 0 001 0z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M22.346 9.988A9.504 9.504 0 0013.333 3.5a9.5 9.5 0 00-8.638 13.459.646.646 0 01.033.248c0 .14-.02.315-.056.523-.064.357-.169.76-.28 1.19l-.06.226c-.128.498-.259 1.028-.304 1.489-.023.231-.028.47.01.69.039.222.126.462.316.653.37.37.93.392 1.366.358.472-.037 1.015-.162 1.524-.286l.26-.063c.43-.106.834-.206 1.196-.266.214-.035.397-.054.546-.053.154 0 .242.021.284.04.258.113.522.214.79.304a9.504 9.504 0 0012.816 5.696.763.763 0 01.284-.04c.15 0 .333.018.547.053.362.06.766.16 1.196.266l.26.063c.509.124 1.052.249 1.524.286.436.034.996.013 1.366-.358.19-.19.277-.43.315-.652a2.6 2.6 0 00.011-.691c-.046-.46-.176-.991-.305-1.489l-.058-.224v-.003c-.113-.43-.218-.832-.281-1.19a3.153 3.153 0 01-.056-.522c0-.146.02-.22.033-.248a9.504 9.504 0 00-5.626-12.971zM13.333 4.5a8.5 8.5 0 00-7.73 12.041c.1.215.126.453.125.669 0 .22-.03.458-.072.694-.07.4-.188.849-.299 1.275l-.056.218c-.131.506-.241.965-.278 1.336-.019.185-.016.324.001.422.015.09.037.115.039.117.026.027.162.1.578.067.381-.03.85-.134 1.366-.26l.246-.06a17.7 17.7 0 011.283-.284c.243-.04.487-.068.714-.067a1.719 1.719 0 01.758.157 9.5 9.5 0 0111.15-11.15A8.502 8.502 0 0013.334 4.5zm14.5 14.5a8.5 8.5 0 10-5.098 7.792c.218-.095.458-.123.681-.124.228-.001.471.027.715.067.403.067.853.178 1.283.283l.245.06c.517.127.986.231 1.366.261.417.033.552-.04.579-.067.001-.002.023-.028.039-.117.017-.098.02-.237.001-.422-.037-.372-.147-.83-.278-1.336a82.684 82.684 0 00-.056-.217 17.248 17.248 0 01-.3-1.276 4.125 4.125 0 01-.072-.694c0-.216.026-.454.125-.669a8.465 8.465 0 00.77-3.541z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgHelpCenterDuotone);
MemoForwardRef.displayName = "HelpCenter";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=HelpCenterDuotone.js.map