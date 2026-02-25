import React from "react";
import { FileTypes } from "../../Utils/attachmentHelpers";
import { AspectRatioType, Extends, WithDsVersionProp } from "../../Utils/commonTypes";
import { MediaCardPropsV2 } from "../../components/MediaCard";
declare type MediaCardAspectRatioType = Extends<AspectRatioType, "4:3" | "16:9">;
export interface MediaCardProps {
    cardType?: "small" | "medium" | "large";
    name: string;
    type?: FileTypes;
    size?: number;
    mimeType: string | null;
    url: string;
    thumbUrl: string;
    icon?: React.ReactElement;
    subtext?: string | React.ReactElement;
    noteContent?: string;
    pageCount?: string;
    options?: React.ReactElement;
    showActionsOnHover?: boolean;
    actionsDropdownVisibility?: boolean;
    bottomElement?: React.ReactElement;
    onClick?: React.MouseEventHandler;
    onDoubleClick?: React.MouseEventHandler;
    onKeyDown?: React.KeyboardEventHandler;
    isActivated?: boolean;
    progress?: number;
    showSubtext?: boolean;
    titleSuffix?: React.ReactElement | string;
    subtitleSuffix?: React.ReactElement | string;
    testId?: string;
    className?: string;
    hideThumbnail?: boolean;
    ratio?: MediaCardAspectRatioType;
    "aria-label"?: string;
    role?: string;
    tabIndex?: number;
}
export interface LegacyMediaCardProps extends MediaCardProps {
    /**
     * @deprecated Such properties are deprecated and will be removed in the next major version.
     * Please use the MediaCardV2 component instead.
     */
    _legacy_cardType?: "small" | "medium" | "large";
}
declare const MediaCardSelector: (props: (MediaCardProps | LegacyMediaCardProps | MediaCardPropsV2) & WithDsVersionProp) => JSX.Element;
export { MediaCardSelector as MediaCard };
