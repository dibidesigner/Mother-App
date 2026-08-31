export default function AdminUsers() {
    return (
        <div className="space-y-6 select-none font-sans">
            <div>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                    Users & Beneficiaries
                </h2>
                <p className="text-gray-500 text-sm font-medium mt-1">
                    Registered citizens, service providers, and Anganwadi workers
                </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 uppercase text-[10px] tracking-wider font-extrabold border-y border-gray-200">
                            <tr>
                                <th className="px-4 py-3">User ID</th>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Role</th>
                                <th className="px-4 py-3">Mobile / Contact</th>
                                <th className="px-4 py-3">District</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 font-medium">
                            <tr>
                                <td className="px-4 py-3 font-mono font-bold text-gray-900">USR-8711</td>
                                <td className="px-4 py-3 font-bold text-gray-900">Anita Patnaik</td>
                                <td className="px-4 py-3"><span className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-bold text-[10px]">Beneficiary</span></td>
                                <td className="px-4 py-3">+91 9876543210</td>
                                <td className="px-4 py-3">Khordha</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-mono font-bold text-gray-900">AWW-4521</td>
                                <td className="px-4 py-3 font-bold text-gray-900">Sujata Behera</td>
                                <td className="px-4 py-3"><span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold text-[10px]">Anganwadi Worker</span></td>
                                <td className="px-4 py-3">+91 9123456789</td>
                                <td className="px-4 py-3">Cuttack</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
