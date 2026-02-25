import React from "react";
import { AvatarProps, AvatarSizes } from "./Avatar";
export interface AvatarSplitProps {
    size: AvatarSizes;
    renderItem: (props: AvatarProps) => React.ReactNode;
}
export declare const AvatarSplit: (props: AvatarSplitProps) => JSX.Element;
