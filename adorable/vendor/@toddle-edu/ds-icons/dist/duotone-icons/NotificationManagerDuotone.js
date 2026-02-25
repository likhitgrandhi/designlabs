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
const SvgNotificationManagerDuotone = React.forwardRef((props, svgRef) => {
    const { color = "neutral", hasBackground = false, containerStyle = {} } = props, rest = __rest(props, ["color", "hasBackground", "containerStyle"]);
    const colorPair = DuotoneIconShadeColorMap[color];
    const svg = (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, rest),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M16 3a.5.5 0 01.5.5v1h.5a.5.5 0 010 1h-2A8.5 8.5 0 006.5 14v10.5h17V20a.5.5 0 011 0v5.5h-19V14A9.5 9.5 0 0115 4.5h.5v-1A.5.5 0 0116 3z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M11 25.5c0 2.2 1.8 3.5 4 3.5s4-1.3 4-3.5" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M15 29.5a4.512 4.512 0 01-4.5-4.5l.5.5h.5c0 1.924 1.576 3 3.5 3s3.5-1.076 3.5-3l1-.5c0 2.476-2.024 4.5-4.5 4.5z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M3.5 25a.5.5 0 01.5-.5h22a.5.5 0 010 1H4a.5.5 0 01-.5-.5zM22.559 6.429a.362.362 0 00-.366.365v.97c0 .169-.098.321-.251.39l-.97.442a.429.429 0 01-.48-.087l-.707-.706c-.034-.034-.113-.073-.226-.073-.114 0-.193.04-.227.073l-.529.53a.33.33 0 00-.073.226c0 .113.04.192.073.226l.706.706a.428.428 0 01.1.45l-.353.97a.429.429 0 01-.403.282h-1.059a.362.362 0 00-.365.366v.706c0 .204.16.365.365.365h1.059c.184 0 .348.118.406.293l.354 1.06a.429.429 0 01-.104.438l-.706.706a.33.33 0 00-.073.226c0 .113.04.193.073.226l.53.53c.033.033.112.073.226.073.113 0 .192-.04.226-.073l.706-.706a.429.429 0 01.48-.087l.971.44c.153.07.251.223.251.391v1.059c0 .204.161.365.366.365h.794a.362.362 0 00.365-.365v-1.059c0-.168.099-.32.252-.39l.97-.441a.429.429 0 01.48.087l.707.706c.033.033.113.073.226.073.099 0 .171-.03.211-.06l.505-.673a.436.436 0 01.04-.046c.033-.034.073-.113.073-.226 0-.114-.04-.193-.073-.227l-.706-.706a.429.429 0 01-.087-.48l.44-.97a.429.429 0 01.391-.252h1.059a.362.362 0 00.365-.365v-.706a.362.362 0 00-.365-.366h-1.059a.429.429 0 01-.39-.251l-.441-.97a.429.429 0 01.087-.481l.706-.706a.264.264 0 000-.365l-.43-.43-.253-.218a.565.565 0 01-.015-.013c-.01 0-.03.003-.059.012a.87.87 0 00-.314.208l-.706.706a.429.429 0 01-.48.087l-.97-.44a.429.429 0 01-.252-.391V6.794a.362.362 0 00-.365-.365h-.706zm-1.223.365a1.22 1.22 0 011.223-1.223h.706a1.22 1.22 0 011.222 1.223v.783l.45.204.495-.496c.166-.165.398-.334.657-.417.26-.084.62-.099.907.176l.255.22a.486.486 0 01.023.021l.44.441a1.121 1.121 0 010 1.577l-.495.496.204.449h.783a1.22 1.22 0 011.223 1.223v.706a1.22 1.22 0 01-1.223 1.222h-.783l-.204.45.496.495c.23.23.324.549.324.833 0 .273-.087.579-.3.807l-.514.685a.435.435 0 01-.04.046c-.23.23-.548.324-.832.324-.284 0-.602-.093-.833-.324l-.495-.496-.45.204v.783a1.22 1.22 0 01-1.222 1.223h-.794a1.22 1.22 0 01-1.223-1.223v-.783l-.449-.204-.496.496c-.23.23-.549.324-.832.324-.284 0-.602-.093-.833-.324l-.529-.53a1.178 1.178 0 01-.324-.832c0-.284.093-.602.324-.832l.518-.52-.171-.514h-.75a1.22 1.22 0 01-1.223-1.222v-.706a1.22 1.22 0 011.223-1.223h.759l.157-.432-.513-.513a1.178 1.178 0 01-.324-.832c0-.284.093-.602.324-.833l.53-.529c.23-.23.548-.324.832-.324.283 0 .601.093.832.324l.496.496.45-.204v-.695z", clipRule: "evenodd" }),
        React.createElement("path", { fill: colorPair.light, d: "M22.911 14.483a2.571 2.571 0 100-5.143 2.571 2.571 0 000 5.143z" }),
        React.createElement("path", { fill: colorPair.dark, fillRule: "evenodd", d: "M22.911 9.77a2.143 2.143 0 100 4.285 2.143 2.143 0 000-4.286zm-3 2.142a3 3 0 116 0 3 3 0 01-6 0z", clipRule: "evenodd" })));
    return hasBackground ? (React.createElement("div", { className: "flex p-2 rounded-2", style: Object.assign({ backgroundColor: colorPair.background }, containerStyle) }, svg)) : (svg);
});
const MemoForwardRef = React.memo(SvgNotificationManagerDuotone);
MemoForwardRef.displayName = "NotificationManager";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=NotificationManagerDuotone.js.map