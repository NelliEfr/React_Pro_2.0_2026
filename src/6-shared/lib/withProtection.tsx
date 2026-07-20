import { Box, CircularProgress } from '@mui/material';
import type { ComponentType, FC } from 'react';
import { Navigate, useLocation } from 'react-router';
import type { UseAuthStrategy } from '6-shared/model/auth';

export const withProtection = <P extends object>(
    WrappedComponent: ComponentType<P>,
    useAuthStrategy: UseAuthStrategy,
) => {
    const ComponentWithProtection: FC<P> = (props) => {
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

        return <WrappedComponent {...props} />;
    };

    ComponentWithProtection.displayName = `${withProtection.name}${WrappedComponent.displayName}`;

    return ComponentWithProtection;
};
