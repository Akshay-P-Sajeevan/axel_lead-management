import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={<h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>}
        >
            <Head title="Dashboard" />

            <div className="px-4 py-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm">
                        <p className="text-slate-600">You're logged in.</p>
                        <Link
                            href={route('leads.index')}
                            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 transition hover:text-emerald-700"
                        >
                            Go to Leads
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
