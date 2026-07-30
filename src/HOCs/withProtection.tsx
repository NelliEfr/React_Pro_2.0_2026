import type { ComponentType, FC } from 'react';
import { Navigate, useLocation } from 'react-router';

export type UseAuthStrategy = () => {
    isAuthenticated: boolean;
    isReady: boolean;
};

export const withProtection = <P extends object>(
    WrappedComponent: ComponentType<P>,
    useAuthStrategy: UseAuthStrategy,
) => {
    const ComponentWithProtection: FC<P> = (props) => {
        console.log('withProtection from lib');
        const { isAuthenticated, isReady } = useAuthStrategy();

        const location = useLocation();

        if (!isReady) return <div>Loading...</div>;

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
