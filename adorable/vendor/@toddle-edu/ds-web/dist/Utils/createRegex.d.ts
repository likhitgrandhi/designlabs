/**Use this function to create regex from user input */
/**This Util function will escape all special regex symbols and then create regex */
/**
 *
 * @param {string} text - text from which regex will be created
 * @param {string} flags - regex flags like "g","i","gi" etc.
 */
export declare const createRegex: ({ text, flags, }: {
    text: string;
    flags: string;
}) => RegExp;
