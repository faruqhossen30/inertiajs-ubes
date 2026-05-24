import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { MessageSquare, Trash2 } from 'lucide-react';

interface Inquiry {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    subject: string | null;
    message: string;
    status: 'new' | 'read' | 'replied';
    created_at: string;
}

interface Props {
    inquiries: {
        data: Inquiry[];
        links: any[];
        meta: any;
    };
}

const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-800',
    read: 'bg-gray-100 text-gray-700',
    replied: 'bg-green-100 text-green-800',
};

export default function InquiryIndex({ inquiries }: Props) {
    const updateStatus = (id: number, status: string) => {
        router.patch(`/admin/inquiries/${id}`, { status }, { preserveScroll: true });
    };

    const destroy = (id: number) => {
        if (confirm('Delete this inquiry?')) {
            router.delete(`/admin/inquiries/${id}`, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout>
            <Head title="Inquiries" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                            <MessageSquare className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
                            <p className="text-gray-500 text-sm">Contact form submissions</p>
                        </div>
                    </div>
                    <div className="text-sm text-gray-500">
                        Total: <strong>{inquiries.meta?.total ?? inquiries.data.length}</strong>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Sender</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Message</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {inquiries.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-12 text-gray-400">
                                            No inquiries yet
                                        </td>
                                    </tr>
                                ) : inquiries.data.map((inquiry) => (
                                    <tr key={inquiry.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-gray-900 text-sm">{inquiry.name}</p>
                                            <p className="text-gray-500 text-xs">{inquiry.email}</p>
                                            {inquiry.phone && <p className="text-gray-400 text-xs">{inquiry.phone}</p>}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-gray-700 text-sm">{inquiry.subject || '—'}</p>
                                        </td>
                                        <td className="px-6 py-4 max-w-xs">
                                            <p className="text-gray-600 text-xs line-clamp-2">{inquiry.message}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={inquiry.status}
                                                onChange={(e) => updateStatus(inquiry.id, e.target.value)}
                                                className={`text-xs font-semibold px-3 py-1.5 rounded-full border-0 cursor-pointer ${statusColors[inquiry.status]}`}
                                            >
                                                <option value="new">New</option>
                                                <option value="read">Read</option>
                                                <option value="replied">Replied</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-gray-500 text-xs">
                                                {new Date(inquiry.created_at).toLocaleDateString('en-GB')}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => destroy(inquiry.id)}
                                                className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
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
