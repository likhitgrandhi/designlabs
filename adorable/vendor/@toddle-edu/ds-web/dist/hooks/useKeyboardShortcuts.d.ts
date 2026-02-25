import { PressedKeyType } from "../Utils/commonTypes";
/**
 * @param {Object} options
 * @param {Function} options.handleShortcuts - function to be called when a shortcut is pressed. It should return a true value when shortcuts are found.
 * @param {Number} options.maxShortcutLength - maximum length of shortcut. Default is 1.
 * @param {Boolean} options.areGlobalShortcuts - whether the shortcut is global or not. Default is false. This is used for shortcuts that should be accessible everywhere. Like: Platform switcher shortcuts, which should work everywhere and as long as it is mounted.
 * @param {Boolean} options.areShortcutsEnabled - whether the shortcuts are enabled or not.
 * @param {Boolean} options.shouldExecuteInCapturePhase - whether to execute handleShortcuts in capture phase or not. Default is false.
 */
export declare type KeyboardShortcutsHookOptions = {
    handleShortcuts: (pressedKeys: PressedKeyType[]) => boolean;
    maxShortcutLength?: number;
    areGlobalShortcuts?: boolean;
    areShortcutsEnabled?: boolean;
    shouldExecuteInCapturePhase?: boolean;
};
declare const useKeyboardShortcuts: ({ handleShortcuts, maxShortcutLength, areGlobalShortcuts, areShortcutsEnabled, shouldExecuteInCapturePhase, }: KeyboardShortcutsHookOptions) => void;
export default useKeyboardShortcuts;
