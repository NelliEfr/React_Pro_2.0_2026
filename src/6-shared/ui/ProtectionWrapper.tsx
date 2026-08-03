import { Box, CircularProgress } from '@mui/material';
import type { FC, PropsWithChildren } from 'react';
import { Navigate, useLocation } from 'react-router';
import type { UseAuthStrategy } from '6-shared/model/auth';

interface Props {
    useAuthStrategy: UseAuthStrategy;
}

export const ProtectionWrapper: FC<PropsWithChildren<Props>> = ({ children, useAuthStrategy }) => {
    const { isAuthenticated, isReady } = useAuthStrategy();

    const location = useLocation();

    if (!isReady)
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <CircularProgress aria-label="Loading…" />
            </Box>
        );

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/signIn"
                replace={true}
                state={{
                    from: location.pathname,
                }}
            />
        );
    }

    return children;
};
