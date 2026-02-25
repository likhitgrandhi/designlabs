import { getShortcutEqualityStatus, EQUAL, fallbackShortcutObject, SHORTCUTS_SUPPORTED, SHORTCUTS_NOT_SUPPORTED, SKIP_DEFAULT_SHORTCUTS, ADD_DEFAULT_SHORTCUTS, } from "../../Utils/commonHelpers";
import _some from "lodash/some";
import _map from "lodash/map";
import _size from "lodash/size";
/**
 * Retained this function for potential future enhancements:
 * We may need to conditionally enable keyboard shortcuts for the entire DropdownMenu,
 * even when submenu items are present. To support this, we can introduce a new prop
 * (e.g., `allowShortcutsIfSubmenu`). When set to `true`, shortcuts will be available
 * across all menu items, excluding those with submenus; when `false`, shortcuts
 * will remain disabled for whole Menu, preserving the original behavior.
 */
export const getShortcutSupportStatus = (options = []) => {
    return SHORTCUTS_SUPPORTED;
};
export const getShouldAddDefaultShortcutsStatus = (options = []) => {
    if (getShortcutSupportStatus(options) === SHORTCUTS_NOT_SUPPORTED)
        return SKIP_DEFAULT_SHORTCUTS;
    const areShortcutsProvided = _some(options, (option) => Boolean(option.shortcut));
    if (areShortcutsProvided)
        return SKIP_DEFAULT_SHORTCUTS;
    return ADD_DEFAULT_SHORTCUTS;
};
export const getOptionsWithDefaultShortcuts = (options) => {
    let index = 0;
    const updatedOptions = _map(options, (option) => {
        /**
         * For itemGroups, we need to iterate through the options inside the group
         */
        if (option.isItemGroup) {
            const updatedGroupOptions = _map(option.options, (groupOption) => {
                if (!groupOption.isDivider && !groupOption.isSubMenu && index <= 8) {
                    index++;
                    const newOption = Object.assign(Object.assign({}, groupOption), { shortcut: {
                            code: `Digit${index}`,
                            label: `${index}`,
                        } });
                    return newOption;
                }
                return groupOption;
            });
            return Object.assign(Object.assign({}, option), { options: updatedGroupOptions });
        }
        if (index <= 8 && !option.isDivider && !option.isSubMenu) {
            index++;
            const newOption = Object.assign(Object.assign({}, option), { shortcut: {
                    code: `Digit${index}`,
                    label: `${index}`,
                } });
            return newOption;
        }
        return option;
    });
    return updatedOptions;
};
/**
 * Why keypath is returned?
 * Web-app is consuming keyPath in some dropdowns, so we need to expose it
 */
export const findOptionByShortcut = (options, shortcut) => {
    let matchedOption = undefined;
    const size = _size(options);
    for (let i = 0; i < size; i++) {
        const option = options[i];
        const { shortcut: optionShortcut = fallbackShortcutObject, isItemGroup, options: itemGroupOptions = [], } = option;
        if (isItemGroup) {
            matchedOption = findOptionByShortcut(itemGroupOptions, shortcut);
            if (matchedOption) {
                break;
            }
        }
        else if (getShortcutEqualityStatus(optionShortcut, shortcut) === EQUAL) {
            matchedOption = {
                keyPath: [option.key],
                option,
            };
            break;
        }
    }
    return matchedOption;
};
//# sourceMappingURL=commonHelpers.js.map