import React from "react";
import cx from "classnames";
/**
 * SkeletonLoader is a loading placeholder component that displays an animated shimmer effect.
 * It can be used to indicate content is loading and improve perceived performance.
 *
 * @example
 * // Square Skeleton
 * <SkeletonLoader width={40} height={40} />

 */
export const SkeletonLoader = ({ width, height, className, style: styleProp, }) => {
    const containerClasses = cx("ds-skeleton-loader", className);
    const style = Object.assign({ width: typeof width === "number" ? `${width}px` : width, height: typeof height === "number" ? `${height}px` : height }, styleProp);
    return React.createElement("div", { style: style, className: containerClasses });
};
//# sourceMappingURL=SkeletonLoader.js.map