import { useEffect, useRef, useState } from 'react';

export const useThrottle = <T>(value: T, ms: number): T => {
    const [throttledValue, setThrottledValue] = useState(value);

    const metaInfoRef = useRef({
        isActive: false,
        actualValue: value,
    });

    useEffect(() => {
        metaInfoRef.current.actualValue = value;

        if (metaInfoRef.current.isActive) {
            return;
        }

        metaInfoRef.current.isActive = true;

        const timeoutId = setTimeout(() => {
            setThrottledValue(metaInfoRef.current.actualValue);
            metaInfoRef.current.isActive = false;
        }, ms);

        return () => clearTimeout(timeoutId);
    }, [ms, value]);

    return throttledValue;
};
