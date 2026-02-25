import React, { forwardRef } from "react";
import cx from "classnames";
export const FormInputErrorV2 = forwardRef(({ error, className }, ref) => {
    const errorContainerClasses = cx("flex break-words text-semantic-error text-body-s", {
        invisible: !error,
    }, className);
    return (React.createElement("span", { "data-ds-version": "2.0", ref: ref, className: errorContainerClasses }, error));
});
FormInputErrorV2.displayName = "FormInputError";
//# sourceMappingURL=FormInputError.js.map