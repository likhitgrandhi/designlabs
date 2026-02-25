import _ from "lodash";
export const SORT_TYPES = ["toggle", "dropdown"];
export const HeaderCellBackgroundVariantStyleMap = {
    light: "bg-surface-primary-enabled",
    subtle: "bg-surface-tertiary-enabled",
};
export const HeaderCellBorderVariantStyleMap = {
    light: "border-secondary",
    subtle: "border-secondary",
};
export const SortDirectionMap = {
    ASC: "ascending",
    DESC: "descending",
};
export const IconButtonVariantStyleMap = {
    light: "neutral",
    subtle: "neutral",
};
export const getColumnOffset = (stickyColumns, header, headers) => {
    let offset = 0;
    let headersTillHeader = [];
    if (headers.filter((head) => head.key === header.key).length === 0)
        return 0;
    // Function to find root parent of a header
    // marks -> maths -> fa1
    // Pass fa1 to find marks in return
    const findParent = (header) => {
        if (header.parent === "root")
            return header;
        const parent = headers.filter((head) => head.key === header.parent)[0];
        // if (parent === undefined) {
        //   return header;
        // }
        return findParent(parent);
    };
    // Function to find leaf node headers for a header
    const findLeafNodes = (currentHeader, leafnodes) => {
        if (!currentHeader)
            return;
        if (currentHeader.key === header.key) {
            leafnodes.push(currentHeader.key);
            return;
        }
        if (!leafnodes.includes(header.key) &&
            currentHeader.children &&
            currentHeader.children.length === 0) {
            leafnodes.push(currentHeader.key);
        }
        const children = headers.filter((head) => currentHeader.children && currentHeader.children.includes(head.key));
        children.forEach((child) => {
            findLeafNodes(child, leafnodes);
        });
    };
    if (headers && headers.length) {
        let idx = -1;
        // Find root parent for a header
        // console.log("Header : ", header, headers);
        // console.log(header);
        const parent = findParent(header);
        // Find root header's index in the headers array
        for (let i = 0; i < headers.length; i++) {
            if (headers[i].key === parent.key) {
                idx = i;
                break;
            }
        }
        // Include all headers before the root parent header of the header for which this function is called
        headersTillHeader = headers.slice(0, idx).map((head) => head.key);
        // Find subheaders/leafNodes of the root header
        let subheaders = [];
        findLeafNodes(headers[idx], subheaders);
        // Find the index of the header in the subheaders and include all the subheaders till the header
        let index = subheaders.indexOf(header.key);
        if (index !== -1) {
            headersTillHeader = [...headersTillHeader, ...subheaders.slice(0, index)];
        }
    }
    let stickyColumnsSameLevel = stickyColumns.filter((column) => {
        if (column.key && headersTillHeader.includes(column.key))
            return true;
        return false;
    });
    if (stickyColumnsSameLevel.length) {
        _.map(stickyColumnsSameLevel, (column) => {
            if (column.width) {
                offset = offset + column.width;
            }
        });
    }
    return offset;
};
// Function to find leaf headers of a given header
export const leafHeaders = (headers, header) => {
    if (header.children && header.children.length === 0) {
        return [header];
    }
    else {
        let leafHeaderArray = [];
        const childrenHeaders = headers.filter((head) => header.children && header.children.includes(head.key));
        childrenHeaders.forEach((child) => {
            const returnedArray = leafHeaders(headers, child);
            leafHeaderArray = _.concat(leafHeaderArray, returnedArray);
        });
        return leafHeaderArray;
    }
};
//# sourceMappingURL=commonHelpers.js.map