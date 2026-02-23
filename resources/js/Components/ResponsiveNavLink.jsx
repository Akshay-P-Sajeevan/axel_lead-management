import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`block w-full rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                active
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            } focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
