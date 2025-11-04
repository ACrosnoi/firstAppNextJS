"use client";
import {useState} from "react";
//For signIn using credentials
import {signIn} from "next-auth/react";
import { useRouter} from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const router = useRouter();
    //This will handle the form submission
    async function handleLogin(e) {
        //So page does not refresh
        e.preventDefault();

        const res = await signIn("credentials", {
            //This prevents auto page redirect (the defualt)
            reidrect: false,
            email,
            password,
        });

        if (res.error) {
            setError("Invalid email or password");
        } else {
            router.push("/dashboard");
        }
    }

    //This returns the jsx (html) form
    return (
        <div>
            <form onSubmit={handleLogin}>
                <input type="text" placeholder="Email" 
                onChange={(e) => setEmail(e.target.value)}/>
                <input type="password" placeholder="Password" 
                onChange={(e) => setPassword(e.target.value)}/>
                <button>
                    Login
                </button>
            </form>
            {error && <p>{error}</p>}
        </div>
    )
}