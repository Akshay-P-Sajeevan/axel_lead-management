import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';

const statusBadgeClass = (status) => {
    const base = 'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium';
    switch (status) {
        case 'new': return `${base} bg-slate-100 text-slate-700`;
        case 'contacted': return `${base} bg-amber-100 text-amber-800`;
        case 'converted': return `${base} bg-emerald-100 text-emerald-800`;
        default: return `${base} bg-slate-100 text-slate-600`;
    }
};

export default function Index({ leads, filters, statusOptions }) {
    const { flash } = usePage().props;
    const [deleteId, setDeleteId] = useState(null);

    const { data, setData, post } = useForm({
        search: filters.search || '',
        status: filters.status || '',
        sort_direction: filters.sort_direction || 'desc',
    });

    const applyFilters = (e) => {
        e.preventDefault();
        post(route('leads.filter'));
    };

    const handleDelete = (lead) => {
        Swal.fire({
            title: 'Delete lead?',
            text: `Are you sure you want to delete "${lead.name}"?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#64748b',
            confirmButtonText: 'Yes, delete',
        }).then((result) => {
            if (result.isConfirmed) {
                setDeleteId(lead.id);
                router.delete(route('leads.destroy', lead.id), { onFinish: () => setDeleteId(null) });
            }
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Leads</h1>
                    <Link href={route('leads.create')}>
                        <PrimaryButton>Add Lead</PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title="Leads" />

            <div className="px-4 py-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                            {flash.success}
                        </div>
                    )}

                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                        <form onSubmit={applyFilters} className="border-b border-slate-200/80 bg-slate-50/50 p-6">
                            <div className="flex flex-wrap items-end gap-4">
                                <div className="min-w-[160px] max-w-[220px]">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Search (name / email)</label>
                                    <input
                                        type="text"
                                        value={data.search}
                                        onChange={(e) => setData('search', e.target.value)}
                                        className="w-full rounded-xl border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                        placeholder="Search..."
                                    />
                                </div>
                                <div className="min-w-[140px]">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Status</label>
                                    <select
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="w-full rounded-xl border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    >
                                        <option value="">All</option>
                                        {statusOptions.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="min-w-[140px]">
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Sort</label>
                                    <select
                                        value={data.sort_direction}
                                        onChange={(e) => setData('sort_direction', e.target.value)}
                                        className="w-full rounded-xl border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    >
                                        <option value="desc">Newest first</option>
                                        <option value="asc">Oldest first</option>
                                    </select>
                                </div>
                                <PrimaryButton type="submit">Apply</PrimaryButton>
                            </div>
                        </form>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead>
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Name</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Email</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Created</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {leads.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-16 text-center text-slate-500">
                                                No leads found.
                                            </td>
                                        </tr>
                                    ) : (
                                        leads.data.map((lead) => (
                                            <tr key={lead.id} className="transition hover:bg-slate-50/50">
                                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">{lead.name}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{lead.email}</td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{lead.phone}</td>
                                                <td className="whitespace-nowrap px-6 py-4">
                                                    <span className={statusBadgeClass(lead.status)}>
                                                        {lead.status?.charAt(0).toUpperCase() + lead.status?.slice(1)}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                                                    {new Date(lead.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                                                    <Link
                                                        href={route('leads.edit', lead.id)}
                                                        className="font-medium text-emerald-600 hover:text-emerald-700"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(lead)}
                                                        disabled={deleteId === lead.id}
                                                        className="ml-4 font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
                                                    >
                                                        {deleteId === lead.id ? 'Deleting...' : 'Delete'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {leads.data.length > 0 && leads.last_page > 1 && (
                            <div className="flex flex-col gap-4 border-t border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-slate-600">
                                    Showing <span className="font-medium">{leads.from}</span> to <span className="font-medium">{leads.to}</span> of <span className="font-medium">{leads.total}</span>
                                </p>
                                <div className="flex gap-2">
                                    {leads.prev_page_url && (
                                        <Link
                                            href={leads.prev_page_url}
                                            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                                        >
                                            Previous
                                        </Link>
                                    )}
                                    {leads.next_page_url && (
                                        <Link
                                            href={leads.next_page_url}
                                            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                                        >
                                            Next
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
