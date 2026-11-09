import Nav from "@components/nav"
import LoginButton from "@components/loginButton";

export default function LoginPage() {

    const signIn = () => {
        console.log("Sign in button clicked");
    };

    return (
        <div className="min-h-screen bg-[#f6f3ee] text-stone-900">
            <Nav />
            <main className="flex min-h-screen items-center justify-center px-4 py-12">
                <section className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                    <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">
                        Create an account
                    </h1>
                    <form className="space-y-5">
                        <div>
                            <label
                                htmlFor="username"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Username
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                required
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                            />
                        </div>
                        <LoginButton />
                    </form>
                </section>
            </main>
        </div>
    );
}
