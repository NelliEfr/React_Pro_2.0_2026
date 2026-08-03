import { createContext, use } from 'react';
import type { AuthContextModel } from '../model/auth';

export const AuthContext = createContext<AuthContextModel>({
    accessToken: '',
    refreshToken: '',
    userId: '',
    name: '',
    login: () => {},
    logout: () => {},
});

export const useAuthContext = () => {
    const authContext = use(AuthContext);

    if (!authContext) {
        throw new Error('useAuthContext должен использоваться только внутри AuthProvider');
    }

    return authContext;
};
