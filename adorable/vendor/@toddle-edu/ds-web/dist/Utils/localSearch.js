import { createRegex } from "./createRegex";
export const localSearch = ({ text = "", searchText, }) => {
    const searchRegex = createRegex({ text: searchText !== null && searchText !== void 0 ? searchText : "", flags: "g" });
    return text.search(searchRegex);
};
//# sourceMappingURL=localSearch.js.map