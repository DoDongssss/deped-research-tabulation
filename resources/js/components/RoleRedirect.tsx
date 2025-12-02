import { router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

interface AuthUser {
    id: number;
    name: string;
    email: string;
    institution: string;
    roles: string[];
    is_admin: boolean;
    is_judge: boolean;
    is_guest: boolean;
}

interface PageProps {
    auth: {
        user: AuthUser | null;
    };
    [key: string]: any;
}

export function RoleRedirect() {
    const { auth } = usePage<PageProps>().props;

    useEffect(() => {
        if (auth.user) {
            const currentPath = window.location.pathname;

            // If user is on the default dashboard, redirect based on role
            if (currentPath === '/dashboard') {
                if (auth.user.is_admin) {
                    router.visit('/admin');
                } else if (auth.user.is_judge) {
                    router.visit('/judge');
                } else if (auth.user.is_guest) {
                    router.visit('/guest');
                }
            }
        }
    }, [auth.user]);

    return null; // This component doesn't render anything
}
