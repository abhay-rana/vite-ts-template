import { useCallback, useEffect, useRef } from 'react';

/**
 * A custom hook that debounces a callback function.
 * @param callback - The callback function to debounce.
 * @param timer - The debounce delay in milliseconds (default: 1000ms).
 * @returns The debounced function with cancel method.
 */
export function useDebounce<T extends (...args: unknown[]) => void>(
    callback: T,
    timer: number = 1000
): T & { cancel(): void } {
    const callbackRef = useRef<T>(callback);
    const timeoutRef = useRef<number>();

    // Update the ref whenever callback changes
    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    // Create the debounced function
    const debouncedFunction = useCallback(
        ((...args: Parameters<T>) => {
            // Clear existing timeout
            if (timeoutRef.current) {
                window.clearTimeout(timeoutRef.current);
            }

            // Set new timeout
            timeoutRef.current = window.setTimeout(() => {
                callbackRef.current(...args);
            }, timer);
        }) as T,
        [timer]
    );

    // Add cancel method
    const cancel = useCallback(() => {
        if (timeoutRef.current) {
            window.clearTimeout(timeoutRef.current);
            timeoutRef.current = undefined;
        }
    }, []);

    // Clean up on unmount
    useEffect(() => {
        return () => {
            cancel();
        };
    }, [cancel]);

    // Return the debounced function with cancel method
    return Object.assign(debouncedFunction, { cancel });
}

//! Example Usage

// import { useState } from 'react';
// import { useDebounce } from './useDebounce';

// const SearchInput = () => {
//     const [value, setValue] = useState('');

//     const performSearch = (searchTerm: string) => {
//         console.log('Searching for:', searchTerm);
//         // API call logic here
//     };

//     const debouncedSearch = useDebounce(performSearch, 500);

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const newValue = e.target.value;
//         setValue(newValue);
//         debouncedSearch(newValue);
//     };

//     return (
//         <input
//             type="text"
//             value={value}
//             onChange={handleChange}
//             placeholder="Search..."
//         />
//     );
// };
