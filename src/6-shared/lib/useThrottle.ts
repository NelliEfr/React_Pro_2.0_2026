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

        // eslint-disable-next-line @eslint-react/web-api-no-leaked-timeout
        setTimeout(() => {
            setThrottledValue(metaInfoRef.current.actualValue);
            metaInfoRef.current.isActive = false;
        }, ms);
    }, [ms, value]);

    return throttledValue;
};
