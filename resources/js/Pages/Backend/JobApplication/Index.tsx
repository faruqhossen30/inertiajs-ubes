import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Briefcase, Eye, Trash2, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface JobApplication {
    id: number;
    name: string;
    email: string;
    phone: string;
    position: string;
    experience: string;
    country: string;
    cv_path: string | null;
    message: string;
    status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected';
    created_at: string;
}

interface Props {
    applications: {
        data: JobApplication[];
        links: any[];
        meta: any;
    };
}

const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-blue-100 text-blue-800',
    shortlisted: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
};

export default function JobApplicationIndex({ applications }: Props) {
    const updateStatus = (id: number, status: string) => {
        router.patch(`/admin/job-applications/${id}`, { status }, { preserveScroll: true });
    };

    const destroy = (id: number) => {
        if (confirm('Are you sure you want to delete this application?')) {
            router.delete(`/admin/job-applications/${id}`, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout>
            <Head title="Job Applications" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                            <Briefcase className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Job Applications</h1>
                            <p className="text-gray-500 text-sm">Manage incoming job applications</p>
                        </div>
                    </div>
                    <div className="text-sm text-gray-500">
                        Total: <strong>{applications.meta?.total ?? applications.data.length}</strong>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Applicant</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Position</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {applications.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-12 text-gray-400">
                                            No applications yet
                                        </td>
                                    </tr>
                                ) : applications.data.map((app) => (
                                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-semibold text-gray-900 text-sm">{app.name}</p>
                                                <p className="text-gray-500 text-xs">{app.email}</p>
                                                <p className="text-gray-400 text-xs">{app.phone}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-gray-700 text-sm">{app.position || '—'}</p>
                                            <p className="text-gray-400 text-xs">{app.experience || ''}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={app.status}
                                                onChange={(e) => updateStatus(app.id, e.target.value)}
                                                className={`text-xs font-semibold px-3 py-1.5 rounded-full border-0 cursor-pointer ${statusColors[app.status]}`}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="reviewed">Reviewed</option>
                                                <option value="shortlisted">Shortlisted</option>
                                                <option value="rejected">Rejected</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-gray-500 text-xs">
                                                {new Date(app.created_at).toLocaleDateString('en-GB')}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {app.cv_path && (
                                                    <a
                                                        href={`/storage/${app.cv_path}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        title="Download CV"
                                                        className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors"
                                                    >
                                                        <Download className="w-4 h-4" />
                                                    </a>
                                                )}
                                                <button
                                                    onClick={() => destroy(app.id)}
                                                    title="Delete"
                                                    className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
