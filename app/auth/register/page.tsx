
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [agree, setAgree] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleRegister = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError("");

    if (
      !fullName ||
      !email ||
      !phone ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agree) {
      setError(
        "Please accept Terms & Conditions."
      );
      return;
    }

    setLoading(true);

    // Backend API Here

    console.log({
      fullName,
      email,
      phone,
      password,
    });

    setTimeout(() => {
      setLoading(false);
      router.push("/auth/login");
    }, 1500);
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
        px-4
        py-10
      "
    >
      <div
        className="
          w-full
          max-w-lg
          rounded-3xl
          bg-white
          shadow-2xl
          border
          p-8
        "
      >
        {/* Logo */}

        <div className="text-center mb-8">
          <div className="text-6xl">
            🚴
          </div>

          <h1
            className="
              text-3xl
              font-black
              text-cyan-600
              mt-3
            "
          >
            FOODIE
          </h1>

          <p className="text-gray-500 mt-2">
            Create your account
          </p>
        </div>

        {error && (
          <div
            className="
              mb-6
              rounded-xl
              bg-red-100
              text-red-600
              p-3
            "
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleRegister}
          className="space-y-5"
        >
          {/* Full Name */}

          <div>
            <label className="font-medium">
              Full Name
            </label>

            <div className="relative mt-2">
              <User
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
                type="text"
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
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

          {/* Email */}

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

          {/* Mobile */}

          <div>
            <label className="font-medium">
              Mobile Number
            </label>

            <div className="relative mt-2">
              <Phone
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
                type="tel"
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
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

          {/* Password */}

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
                placeholder="Create password"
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

                    {/* Confirm Password */}

          <div>
            <label className="font-medium">
              Confirm Password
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
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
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
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                "
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Terms */}

          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) =>
                setAgree(e.target.checked)
              }
              className="mt-1"
            />

            <span>
              I agree to the{" "}
              <Link
                href="/terms"
                className="text-cyan-600 font-medium"
              >
                Terms &
                Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-cyan-600 font-medium"
              >
                Privacy Policy
              </Link>
            </span>
          </label>

          {/* Register Button */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              h-12
              rounded-xl
              bg-cyan-600
              hover:bg-cyan-700
              text-white
              font-semibold
              transition
              flex
              items-center
              justify-center
              gap-2
            "
          >
            {loading ? (
              "Creating Account..."
            ) : (
              <>
                Create Account
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Divider */}

        <div className="my-6 flex items-center">
          <div className="flex-1 h-px bg-gray-300"></div>

          <span className="px-4 text-sm text-gray-500">
            OR
          </span>

          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Social Login */}

        <div className="space-y-3">

          <button
            className="
              w-full
              h-12
              rounded-xl
              border
              hover:bg-gray-100
              transition
              font-medium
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
              font-medium
            "
          >
            Continue with GitHub
          </button>

        </div>

        {/* Login */}

        <div className="text-center mt-8">

          Already have an account?

          <Link
            href="/auth/login"
            className="
              ml-2
              text-cyan-600
              font-semibold
            "
          >
            Login
          </Link>

        </div>

      </div>

    </main>

  );

}