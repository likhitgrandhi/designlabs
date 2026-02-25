import { nanoid } from "nanoid";
export const getNewItem = () => {
    const newItem = {
        id: nanoid(),
        value: "",
        isSelected: true,
    };
    return newItem;
};
export const reorderList = (list, startIndex, endIndex) => {
    const result = [...list];
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
};
//# sourceMappingURL=commonHelpers.js.map