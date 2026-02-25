import React from "react";
export declare type SkeletonVariant = "circular" | "rounded" | "rectangular";
export interface SkeletonLoaderProps {
    /**
     * Width of the skeleton loader. Can be a number (px) or string (e.g., "100%", "10rem").
     * @required
     */
    width: string | number;
    /**
     * Height of the skeleton loader. Can be a number (px) or string (e.g., "100%", "2rem").
     * @required
     */
    height: string | number;
    /**
     * Additional CSS classes to apply to the skeleton loader.
     */
    className?: string;
    /**
     * Additional inline styles to apply to the skeleton loader.
     */
    style?: React.CSSProperties;
}
/**
 * SkeletonLoader is a loading placeholder component that displays an animated shimmer effect.
 * It can be used to indicate content is loading and improve perceived performance.
 *
 * @example
 * // Square Skeleton
 * <SkeletonLoader width={40} height={40} />

 */
export declare const SkeletonLoader: React.FC<SkeletonLoaderProps>;
