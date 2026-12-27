import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

const input =
  "mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm font-normal outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const social =
  "flex h-11 w-full items-center justify-center gap-2 rounded-full border border-gray-100 bg-gray-50 text-sm font-semibold hover:bg-gray-100";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 text-gray-900">
      <div className="w-full max-w-sm rounded-3xl bg-blue-100">
        <div className="rounded-3xl bg-white p-6 shadow-lg">
          <h1 className="text-center text-lg font-bold">Welcome back</h1>
          <p className="mb-6 text-center text-xs text-gray-500">
            Please enter your details to log in
          </p>

          <form className="space-y-5">
            <label className="block text-xs font-semibold">
              Email
              <input type="email" placeholder="Enter your email" className={input} />
            </label>
            <label className="block text-xs font-semibold">
              Password 
              <input type="password" placeholder="Enter your password" className={input} />
            </label>
            <button type="button" className="h-11 w-full rounded-full bg-gradient-to-b from-blue-600 to-blue-500 text-sm font-semibold text-white shadow hover:from-blue-700 hover:to-blue-600">
              Log in
            </button>
          </form>

          <div className="my-4 flex items-center gap-3 text-xs text-gray-500">
            <span className="h-px flex-1 bg-gray-200" />
            or
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="space-y-3">
            <button type="button" className={social}>
              <FcGoogle size={18} /> Log in with Google
            </button>
            <button type="button" className={social}>
              <FaApple size={18} /> Log in with Apple
            </button>
          </div>
        </div>

        <p className="py-2 text-center text-xs text-gray-600">
          Don’t have an account?{" "}
          <Link href="/auth/register" className="font-semibold text-blue-600">Sign up</Link>
        </p>
      </div>
    </main>
  );
}