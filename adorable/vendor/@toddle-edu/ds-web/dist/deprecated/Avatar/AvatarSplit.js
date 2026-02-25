import React from "react";
import cx from "classnames";
import { SizeClassMapping } from "./Avatar";
const AvatarSplitGapMap = {
    "x-large": "gap-0.5",
    medium: "gap-0.5",
    small: "gap-0.5",
    "x-small": "gap-0.25",
    "xx-small": "gap-0.25",
    "xxx-small": "gap-0.25",
};
export const AvatarSplit = (props) => {
    const { size = "small", renderItem } = props;
    const [childrenCount, setChildrenCount] = React.useState(0);
    const avatarSplitElementClasses = "overflow-hidden w-full h-full";
    const childrenCountBasedGridClasses = cx(childrenCount > 2 ? "grid grid-cols-2 grid-rows-2" : "");
    const avatarSplitClasses = cx("flex items-center avatar-split", AvatarSplitGapMap[size], SizeClassMapping[size], childrenCountBasedGridClasses, `avatar-chlidren-${childrenCount}`);
    return (React.createElement("div", { "data-ds-version": "1.0", className: avatarSplitClasses, ref: (node) => {
            setChildrenCount(() => (node === null || node === void 0 ? void 0 : node.children.length) || 0);
        } }, renderItem({
        className: avatarSplitElementClasses,
        size,
        shape: "square",
        useSingleInitial: true,
    })));
};
//# sourceMappingURL=AvatarSplit.js.map