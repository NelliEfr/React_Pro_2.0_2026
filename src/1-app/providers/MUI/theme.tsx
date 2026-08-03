import { createTheme, useTheme } from '@mui/material';
import type { LinkProps } from '@mui/material/Link';
import { type Ref } from 'react';
import { NavLink as NavRouterLink } from 'react-router';
import type { NavLinkProps as NavRouterLinkProps } from 'react-router';

// Смотри доку https://mui.com/material-ui/guides/routing/

interface Props extends Omit<NavRouterLinkProps, 'to'> {
    href: NavRouterLinkProps['to'];
    ref: Ref<HTMLAnchorElement>;
}

const LinkBehavior = ({ href, style, ref, ...other }: Props) => {
    const theme = useTheme();

    return (
        <NavRouterLink
            style={({ isActive }) => {
                return {
                    ...style,
                    color: isActive ? theme.palette.warning.main : theme.palette.primary.main,
                };
            }}
            // Prop end нужен для более точного определения активной ссылки
            // Читай доку https://reactrouter.com/en/main/components/nav-link#end
            end
            ref={ref}
            to={href}
            {...other}
        />
    );
};

LinkBehavior.displayName = 'LinkBehavior';

export const theme = createTheme({
    components: {
        MuiLink: {
            defaultProps: {
                component: LinkBehavior,
                underline: 'none',
            } as Omit<LinkProps, 'className'>,
        },
        MuiButtonBase: {
            defaultProps: {
                LinkComponent: LinkBehavior,
            },
        },
    },
});
