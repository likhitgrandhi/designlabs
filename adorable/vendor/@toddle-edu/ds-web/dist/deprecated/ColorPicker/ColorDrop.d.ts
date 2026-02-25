/// <reference types="react" />
import { Extends, SizeType } from "Utils/commonTypes";
export interface ColorDropProps {
    color: string | null;
    isSelected?: boolean;
    className?: string;
    colorDropSize?: number;
    noColorSvgSize?: Extends<SizeType, "xx-small" | "xxx-small">;
    shape?: "circle" | "square" | undefined;
}
declare const ColorDrop: ({ isSelected, colorDropSize, className, color, noColorSvgSize, shape, }: ColorDropProps) => JSX.Element;
export default ColorDrop;
