import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

export const meta = () => [
    { title: "ResumAI | Auth" },
    { name: "description", content: "Login to your account" },
];

const Auth = () => {
    const { isLoading, auth } = usePuterStore();
    const location = useLocation();
    const next = location.search.split("next=")[1] || "/";
    const navigate = useNavigate();


    const handleLogin = async () => {
        await auth.signIn();
        navigate(next); // redirect after successful login
    };

    const handleLogout = async () => {
        await auth.signOut();
        navigate("/auth"); // reload auth page
    };

    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex items-center justify-center">
            <div className="gradient-border shadow-lg">
                <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1>Welcome</h1>
                        <h2>Log in to continue your job journey</h2>
                    </div>
                    <div>
                        {isLoading ? (
                            <button className="auth-button animate-pulse">Signing you in...</button>
                        ) : auth.isAuthenticated ? (
                            <button className="auth-button" onClick={handleLogout}>
                                Logout ({auth.user?.username})
                            </button>
                        ) : (
                            <button className="auth-button" onClick={handleLogin}>
                                Login with Puter
                            </button>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Auth;
