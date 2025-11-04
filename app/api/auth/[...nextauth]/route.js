import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
//Everything is handled by next-auth
export const authOptions = {
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                username: {label: "Username", type: "text", placeholder: "user"},
                password: {label: "Password", type: "password"},
                email: {label: "Email", type:  "text"},
            },
            //When signIn is used, it runs authorize and returns the user object (if valid)
            async authorize(credentials) {
                const {password, email} = credentials;

                //Finds user and verifies password
                const user = Credentials.find(
                    (u) => u.email === email && u.password === password
                );
                
                if (user) return user;
                return null;
            },

        }),
    ],

    //Customize JWT to include role
    //We can customize what goes into tokens
    callbacks: {
        //This runs when a jwt is made
        async jwt({ token, user }) {
            if (user) token.role = user.role;
            return token
        },
        //When session is accessed
        async session({ session, token}) {
            if (token?.role) session.user.role = token.role;
            return session;
        },
    },

    session: {strategy: "jwt"},
    secret: process.env.NEXTAUTH_SECRET || "dev-secret",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST};