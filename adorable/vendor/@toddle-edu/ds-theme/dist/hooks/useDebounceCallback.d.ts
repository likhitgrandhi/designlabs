/// <reference types="lodash" />
declare const useDebounceCallback: (cb: Function, delay: number) => import("lodash").DebouncedFunc<any>;
export default useDebounceCallback;
