
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");

  if (!email || !password) {
    setError("Please fill all fields.");
    return;
  }

  try {
    setLoading(true);

    const url = `${process.env.NEXT_PUBLIC_API_URL}/auth/login`;

  console.log("ENV =", process.env.NEXT_PUBLIC_API_URL);
    console.log("Request URL:", url);

const response = await fetch(
  "http://localhost:3000/api/auth/login",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  }
);

    console.log("Status:", response.status);
    console.log(
      "Content-Type:",
      response.headers.get("content-type")
    );

const text = await response.text();

if (!response.ok) {
  // If the server returned HTML (like a 404 page), don't throw the whole HTML string
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("text/html")) {
    throw new Error(`Server returned a ${response.status} error page. Check your API URL.`);
  }
  throw new Error(text || "An error occurred during login.");
}

const data = JSON.parse(text);

    console.log("Login Success:", data);

    localStorage.setItem(
      "access_token",
      data.access_token
    );

    router.push("/dashboard");
  } catch (err: any) {
    console.error(err);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <main
      className="
      min-h-screen
      bg-gradient-to-br
      from-cyan-100
      via-white
      to-cyan-50
      flex
      items-center
      justify-center
      p-5
    "
    >
      <div
        className="
        w-full
        max-w-md
        rounded-3xl
        bg-white
        shadow-2xl
        border
        p-8
      "
      >
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">
            🚴
          </div>

          <h1
            className="
            text-3xl
            font-black
            text-cyan-600
          "
          >
            FOODIE
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your account
          </p>
        </div>

        {error && (
          <div
            className="
            bg-red-100
            text-red-600
            p-3
            rounded-xl
            mb-5
          "
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >
          <div>
            <label className="font-medium">
              Email
            </label>

            <div className="relative mt-2">
              <Mail
                size={18}
                className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-gray-400
              "
              />

              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="
                w-full
                h-12
                rounded-xl
                border
                pl-12
                pr-4
                outline-none
                focus:border-cyan-500
              "
              />
            </div>
          </div>

          <div>
            <label className="font-medium">
              Password
            </label>

            <div className="relative mt-2">
              <Lock
                size={18}
                className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-gray-400
              "
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="
                w-full
                h-12
                rounded-xl
                border
                pl-12
                pr-12
                outline-none
                focus:border-cyan-500
              "
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
              "
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          <div
            className="
            flex
            justify-between
            text-sm
          "
          >
            <label className="flex gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              href="/auth/forgot-password"
              className="text-cyan-600"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            h-12
            rounded-xl
            bg-cyan-600
            text-white
            font-semibold
            hover:bg-cyan-700
            transition
            flex
            items-center
            justify-center
            gap-2
          "
          >
            {loading ? (
              "Signing In..."
            ) : (
              <>
                Login
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="my-6 text-center text-gray-400">
          OR
        </div>

        <div className="space-y-3">
          <button
            className="
            w-full
            h-12
            rounded-xl
            border
            hover:bg-gray-100
            transition
          "
          >
            Continue with Google
          </button>

          <button
            className="
            w-full
            h-12
            rounded-xl
            border
            hover:bg-gray-100
            transition
          "
          >
            Continue with GitHub
          </button>
        </div>

        <div className="text-center mt-8">
          Don't have an account?
{/* Line 260 దగ్గర ఇలా మార్చండి */}
<Link href="/auth/register" className="ml-2 text-cyan-600 font-semibold">
  Register
</Link>

        </div>
      </div>
    </main>
  );
}