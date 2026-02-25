import _ from "lodash";
export const getColumnOffset = (stickyColumns, header) => {
    let offset = 0;
    if (stickyColumns.length) {
        const index = _.findIndex(stickyColumns, { key: header.key });
        if (index > 0) {
            _.map(_.slice(stickyColumns, 0, index), (column) => {
                if (column.width) {
                    offset = offset + column.width;
                }
            });
        }
    }
    return offset;
};
//# sourceMappingURL=commonHelpers.js.map