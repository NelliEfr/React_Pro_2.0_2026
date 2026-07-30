import { useEffect, useState } from 'react';
import type { UseAuthStrategy } from '../model/auth';
import { useAuthContext } from './authContext';

export const useContextAuthStrategy: UseAuthStrategy = () => {
    const [state, setState] = useState(false);

    useEffect(() => {
        const id = setTimeout(() => setState(true), 500);
        return () => clearTimeout(id);
    }, []);

    const { accessToken } = useAuthContext();

    return {
        isAuthenticated: !!accessToken,
        isReady: state,
    };
};
