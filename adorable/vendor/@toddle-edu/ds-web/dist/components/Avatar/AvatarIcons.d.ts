import React, { ReactElement } from "react";
import { AvatarSizesV2 } from "./Avatar";
export interface IconPropsV2 {
    className?: string;
    size?: AvatarSizesV2;
}
export interface IconAvatarPropsV2 extends IconPropsV2 {
    icon: ReactElement;
}
export declare const IndividualAvatarIconV2: (props: IconPropsV2) => JSX.Element;
export declare const GroupAvatarIconV2: (props: IconPropsV2) => JSX.Element;
export declare const IconAvatar: (props: IconAvatarPropsV2) => React.ReactElement<any, string | React.JSXElementConstructor<any>>;
