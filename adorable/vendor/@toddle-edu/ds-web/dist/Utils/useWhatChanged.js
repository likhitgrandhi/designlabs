import _ from "lodash";
import { useEffect, useRef } from "react";
let what_debug_changed = 0;
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
function useHotRefs(value) {
    const fnRef = useRef(value);
    useEffect(() => {
        fnRef.current = value;
    });
    return fnRef;
}
export default function useWhatChanged({ component = "", dependencies, }) {
    const dependencyRef = useRef(dependencies);
    const backgroundColorRef = useRef('');
    const whatChangedHookCountRef = useRef(1);
    useEffect(() => {
        if (dependencyRef.current &&
            !_.isEmpty(dependencyRef.current)) {
            what_debug_changed++;
            whatChangedHookCountRef.current = what_debug_changed;
            backgroundColorRef.current = getRandomColor();
        }
    }, [dependencyRef]);
    function postConsole() {
        console.log('\n');
        console.log(`%c///// END SECTION/////`, `background: ${backgroundColorRef.current}; color: white; font-size: 10px`, '\n');
        console.log('\n');
        console.log('\n');
    }
    function logBanners({ isFirstMount, suffixText, isBlankArrayAsDependency, }) {
        console.log(`%c///// START SECTION /////`, `background: ${backgroundColorRef.current}; color: white; font-size: 10px`, '\n');
        console.log('\n');
        console.log(`%c ${whatChangedHookCountRef.current} `, `background: ${backgroundColorRef.current}; color: white; font-size: 10px`, '👇🏾', `${isFirstMount ? 'FIRST RUN' : 'UPDATES'}`, `${suffixText}`);
        if (isBlankArrayAsDependency) {
            postConsole();
        }
    }
    const longBannersRef = useHotRefs(logBanners);
    useEffect(() => {
        if (!dependencyRef.current)
            return;
        const dependencyKeys = Object.keys(dependencyRef.current);
        const whatChanged = {};
        dependencyKeys.forEach(key => {
            const arePreviousAndCurrentValuesEqual = dependencyRef.current[key] === dependencies[key];
            if (!arePreviousAndCurrentValuesEqual) {
                const prevValue = dependencyRef.current[key];
                dependencyRef.current[key] = dependencies[key];
                whatChanged[`"✅" ${key}`] = {
                    'Previous Value': prevValue,
                    'New Value': dependencies[key],
                    'Deep Compare': _.isEqual(prevValue, dependencies[key]),
                    'Shallow Compare': prevValue === dependencies[key],
                };
                return;
            }
            whatChanged[`"⏺" ${key}`] = {
                'Previous Value': dependencies[key],
                'New Value': dependencies[key],
            };
        });
        longBannersRef.current({
            isFirstMount: false,
            suffixText: "",
            isBlankArrayAsDependency: false
        });
        console.group(component);
        console.table(whatChanged);
        console.groupEnd();
        postConsole();
    }, [
        ...(() => {
            return _.isEmpty(dependencies) ? [] : Object.values(dependencies);
        })(), , dependencyRef
    ]);
}
//# sourceMappingURL=useWhatChanged.js.map