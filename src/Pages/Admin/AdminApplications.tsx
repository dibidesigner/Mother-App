export default function AdminApplications() {
    return (
        <div className="space-y-6 select-none font-sans">
            <div>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                    Applications Management
                </h2>
                <p className="text-gray-500 text-sm font-medium mt-1">
                    Review and verify submitted scheme applications
                </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Search by Registration ID or Name..."
                        className="w-full sm:w-80 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-[#D61256] focus:outline-none"
                    />
                    <div className="flex space-x-2">
                        <select className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium text-gray-700">
                            <option>All Schemes</option>
                            <option>PMMVY - MAMATA</option>
                            <option>UNNATI</option>
                            <option>Malati Devi</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase text-[10px] tracking-wider font-extrabold border-y border-gray-200">
                            <tr>
                                <th className="px-4 py-3">Reg. ID</th>
                                <th className="px-4 py-3">Applicant Name</th>
                                <th className="px-4 py-3">Scheme</th>
                                <th className="px-4 py-3">Submission Date</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 font-medium">
                            <tr>
                                <td className="px-4 py-3 font-mono font-bold text-gray-900">OD-2026-9812</td>
                                <td className="px-4 py-3 font-bold text-gray-900">Sunita Dehury</td>
                                <td className="px-4 py-3">PMMVY - MAMATA</td>
                                <td className="px-4 py-3">30 Aug 2026</td>
                                <td className="px-4 py-3"><span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-[10px] font-bold">Approved</span></td>
                                <td className="px-4 py-3"><button className="text-[#D61256] font-bold hover:underline">View Details</button></td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-mono font-bold text-gray-900">OD-2026-9813</td>
                                <td className="px-4 py-3 font-bold text-gray-900">Priyanka Mohanty</td>
                                <td className="px-4 py-3">UNNATI (Nutrition)</td>
                                <td className="px-4 py-3">30 Aug 2026</td>
                                <td className="px-4 py-3"><span className="bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full text-[10px] font-bold">Pending Review</span></td>
                                <td className="px-4 py-3"><button className="text-[#D61256] font-bold hover:underline">Verify</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
