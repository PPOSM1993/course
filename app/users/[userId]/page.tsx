
async function fetchUser(userId: string) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    if (!response.ok) {
        return null;
    }
    const user = await response.json();
    return user;
}


export default async function UserPage({
    params,
}: {
    params: Promise<{ userId: string }>
}
) {
    const { userId } = await params;
    const user = await fetchUser(userId);

    return (
        <>
            <div className="grid grid-rows-[20px_1fr] h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-4">
                <h1 className="text-center">User Page</h1>
                <p className="text-center">ID: {userId}</p>

                <p>
                    <strong>Name:</strong> {user?.name}
                </p>
                <p></p>
            </div>
        </>
    )
}