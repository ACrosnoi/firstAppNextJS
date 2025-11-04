
import SideBar from "./components/SideBar"
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";


export default async function Home() {
    const user = await getServerSession(authOptions);
    let name;
    if (user) {
        name = user.name;
    } else {
        name = false;
    };
    return (
        <main>
            <h1>Home Page</h1>
            <p>Welcome to my site!</p>
            <SideBar name={name} />
        </main>
    );
}

