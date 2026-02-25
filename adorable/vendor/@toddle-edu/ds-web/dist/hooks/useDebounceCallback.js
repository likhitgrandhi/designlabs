import { useCallback } from "react";
import _debounce from "lodash/debounce";
const useDebounceCallback = (cb, delay) => {
    /**
     * this hook is used to debouce the field values.
     */
    const callbackFunc = useCallback(_debounce(cb, delay), []);
    return callbackFunc;
};
export default useDebounceCallback;
//# sourceMappingURL=useDebounceCallback.js.map