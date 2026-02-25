import * as React from "react";
import withColoredIcon from "../utils/withColoredIcon";
const SvgGoogleCalendarColored = React.forwardRef((props, svgRef) => {
    return (React.createElement("svg", Object.assign({ fill: "none", viewBox: "0 0 32 32", ref: svgRef }, props),
        React.createElement("path", { fill: "#fff", d: "M22.842 9.158l-6.158-.684-7.526.684L8.474 16l.684 6.842 6.842.855 6.842-.855.684-7.013-.684-6.671z" }),
        React.createElement("path", { fill: "#1A73E8", d: "M11.965 19.773c-.511-.345-.866-.85-1.059-1.517l1.187-.489c.108.41.296.729.565.954.267.226.592.337.971.337.389 0 .722-.118 1.001-.354.279-.236.42-.537.42-.901 0-.373-.148-.678-.442-.913-.294-.236-.664-.355-1.105-.355h-.686V15.36h.615c.38 0 .7-.102.96-.308.26-.205.39-.485.39-.843a.932.932 0 00-.349-.761c-.232-.19-.527-.286-.884-.286-.349 0-.626.093-.832.28a1.636 1.636 0 00-.448.685l-1.175-.49c.156-.44.442-.83.86-1.167.42-.337.955-.507 1.605-.507.48 0 .914.093 1.297.28.383.185.684.444.901.772.217.33.325.7.325 1.11 0 .42-.1.773-.303 1.064-.201.291-.45.513-.744.669v.07c.38.157.71.414.955.744.248.334.373.732.373 1.198 0 .465-.118.88-.354 1.245a2.453 2.453 0 01-.977.86 3.08 3.08 0 01-1.401.315 2.9 2.9 0 01-1.666-.517zm7.285-5.89l-1.297.942-.651-.989 2.338-1.686h.896v7.955H19.25v-6.223z" }),
        React.createElement("path", { fill: "#EA4335", d: "M22.842 29L29 22.842l-3.079-1.368-3.079 1.368-1.368 3.08L22.842 29z" }),
        React.createElement("path", { fill: "#34A853", d: "M7.79 25.921L9.158 29h13.684v-6.158H9.158l-1.368 3.08z" }),
        React.createElement("path", { fill: "#4285F4", d: "M5.053 3A2.052 2.052 0 003 5.053v17.789l3.079 1.368 3.079-1.368V9.158h13.684l1.368-3.08L22.842 3H5.052z" }),
        React.createElement("path", { fill: "#188038", d: "M3 22.842v4.105C3 28.082 3.919 29 5.053 29h4.105v-6.158H3z" }),
        React.createElement("path", { fill: "#FBBC04", d: "M22.842 9.158v13.684H29V9.158l-3.079-1.369-3.079 1.369z" }),
        React.createElement("path", { fill: "#1967D2", d: "M29 9.158V5.053A2.052 2.052 0 0026.947 3h-4.105v6.158H29z" })));
});
const MemoForwardRef = React.memo(SvgGoogleCalendarColored);
MemoForwardRef.displayName = "GoogleCalendar";
export default withColoredIcon(MemoForwardRef);
//# sourceMappingURL=GoogleCalendarColored.js.map