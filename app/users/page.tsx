"use client";

export default function UsersPage() {

    const users = [
        { id: 1, name: "John Doe", email: "john@example.com" },
        { id: 2, name: "Jane Smith", email: "jane@example.com" },
        { id: 3, name: "Bob Johnson", email: "bob@example.com" },
        { id: 4, name: "Alice Williams", email: "alice@example.com" },
        { id: 5, name: "Charlie Brown", email: "charlie@example.com" },
        { id: 6, name: "Dave Thomas", email: "dave@example.com" },
        { id: 7, name: "Eve Brown", email: "eve@example.com" },
        { id: 8, name: "Frank Williams", email: "frank@example.com" },
        { id: 9, name: "Grace Jones", email: "grace@example.com" },
    ];

    return (
        <>
            <div className="grid grid-rows-[20px_1fr] h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
                <table className="table-auto border-collapse border border-slate-500 p-6">
                    <thead className="text-left bg-slate-700">
                        <tr className="border-b border-slate-500 text-left">
                            <th className="p-4 text-center">ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                        </tr>
                    </thead>
                    <tbody className="border border-slate-500 bg-slate-800 bg-opacity-50">
                        {users.map((user) => (
                            <tr key={user.id} className="border-b border-slate-500 hover:bg-slate-700 hover:bg-opacity-50 text-left">
                                <td className="p-4 text-center">{user.id}</td>
                                <td className="p-4">{user.name}</td>
                                <td className="p-4">{user.email}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>
        </>
    )
}