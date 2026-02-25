import React from "react";
import { ThemeType } from "../../Utils/commonTypes";
export interface ColorDropPropsV2 {
    color?: string | null;
    isSelected?: boolean;
    className?: string;
    usedInTrigger?: boolean;
    isCompact?: boolean;
    theme?: ThemeType;
    isFocused?: boolean;
    handleGridKeyDown?: (e: React.KeyboardEvent) => void;
}
declare const ColorDrop: (props: ColorDropPropsV2) => JSX.Element;
export default ColorDrop;
