import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";
import PasswordInput from "../components/PasswordInput";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { loginAdmin, isAdminLoading } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) return;

    setIsSubmitting(true);

    try {
      const success = await loginAdmin({
        email: email.trim(),
        password,
      });

      if (success) {
        navigate("/AdminDashboard", { replace: true });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAdminLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="h-9 w-9 border-4 border-[#2d5f6e]/20 border-t-[#007a8c] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-gray-500">
            Checking administrator session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col lg:flex-row bg-white overflow-hidden">
      {/* LEFT: AEVION BRAND PANEL */}
      <section className="hidden lg:flex w-[48%] min-h-screen flex-col justify-center px-10 xl:px-14 py-12 bg-gradient-to-br from-[#0c4a6e] to-[#0A1238] relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute -top-32 -left-24 w-[26rem] h-[26rem] rounded-full bg-[#007a8c] opacity-30 blur-3xl" />

        <div className="absolute -bottom-40 -right-24 w-[26rem] h-[26rem] rounded-full bg-[#615fff] opacity-20 blur-3xl" />

        <div className="relative z-10 w-full max-w-xl mx-auto">
          {/* Brand badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7be0c3] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#7be0c3]" />
            </span>
            Aevion.AI Administration
          </div>

          {/* Main heading */}
          <h1 className="mt-7 font-urbanist text-4xl xl:text-5xl font-extrabold text-white leading-[1.12] tracking-tight">
            Manage Your
            <br />
            <span className="bg-gradient-to-r from-[#7be0c3] to-[#8fb2ff] bg-clip-text text-transparent">
              Aevion.AI Platform
            </span>
          </h1>

          <p className="mt-6 text-base xl:text-lg leading-8 text-white/70 max-w-lg">
            Your central workspace for overseeing platform activity, managing
            teachers, and monitoring the Aevion.AI ecosystem.
          </p>

          {/* Admin illustration */}
          <div className="mt-12 rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md p-6 shadow-2xl shadow-black/20">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-[#007a8c]/30 border border-[#7be0c3]/20 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7be0c3"
                    strokeWidth="1.6"
                    className="w-6 h-6"
                  >
                    <path d="M12 3 4 6v5c0 5.2 3.4 8.5 8 10 4.6-1.5 8-4.8 8-10V6l-8-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>

                <div>
                  <p className="text-white font-semibold">Admin Workspace</p>
                  <p className="text-xs text-white/50 mt-1">
                    Platform management
                  </p>
                </div>
              </div>

              <span className="h-2.5 w-2.5 rounded-full bg-[#7be0c3] shadow-[0_0_12px_#7be0c3]" />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="rounded-xl bg-white/[0.06] border border-white/10 p-4">
                <div className="flex items-center gap-2 text-[#7be0c3]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="w-5 h-5"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="10" cy="7" r="4" />
                    <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span className="text-xs font-medium">Teachers</span>
                </div>
                <p className="text-sm text-white/60 mt-3">Account management</p>
              </div>

              <div className="rounded-xl bg-white/[0.06] border border-white/10 p-4">
                <div className="flex items-center gap-2 text-[#8fb2ff]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="w-5 h-5"
                  >
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-5 5" />
                  </svg>
                  <span className="text-xs font-medium">Analytics</span>
                </div>
                <p className="text-sm text-white/60 mt-3">Platform insights</p>
              </div>

              <div className="rounded-xl bg-white/[0.06] border border-white/10 p-4">
                <div className="flex items-center gap-2 text-[#7be0c3]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="w-5 h-5"
                  >
                    <path d="M12 8v4l3 2" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                  <span className="text-xs font-medium">Activity</span>
                </div>
                <p className="text-sm text-white/60 mt-3">
                  Monitor platform usage
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.06] border border-white/10 p-4">
                <div className="flex items-center gap-2 text-[#8fb2ff]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M12 3 4 6v5c0 5.2 3.4 8.5 8 10 4.6-1.5 8-4.8 8-10V6l-8-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span className="text-xs font-medium">Security</span>
                </div>
                <p className="text-sm text-white/60 mt-3">
                  Protected administration
                </p>
              </div>
            </div>
          </div>

          <p className="mt-7 text-sm text-[#7be0c3] font-medium">
            ✦ One platform. Complete oversight.
          </p>
        </div>
      </section>

      {/* RIGHT: ADMIN LOGIN FORM */}
      <section className="flex-1 min-h-screen flex items-center justify-center px-5 sm:px-10 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="inline-block mb-9">
            <img
              src="/assets/logo.svg"
              alt="Aevion.AI"
              className="h-20 w-auto"
            />
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#007a8c] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#007a8c]" />
              Administration Portal
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight">
              Welcome Back
            </h2>

            <p className="mt-3 text-gray-600 leading-6">
              Sign in to access your Aevion.AI administration workspace.
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email address
              </label>

              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full h-12 px-4 bg-gray-100 border border-gray-300 rounded-md text-gray-800 placeholder-gray-400 outline-none focus:border-[#2d5f6e] focus:ring-2 focus:ring-[#2d5f6e]/30 transition"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>

              <PasswordInput
                id="admin-password"
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-12 px-4 bg-gray-100 border border-gray-300 rounded-md text-gray-800 placeholder-gray-400 outline-none focus:border-[#2d5f6e] focus:ring-2 focus:ring-[#2d5f6e]/30 transition"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 rounded-md bg-[#2d5f6e] hover:bg-[#244d5a] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-all shadow-lg shadow-[#2d5f6e]/20"
            >
              {isSubmitting ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Sign In to Admin Portal"
              )}
            </button>
          </form>

          {/* Security information */}
          <div className="mt-7 flex items-start gap-3 rounded-lg bg-[#f0f7f7] border border-[#d7e8e8] p-4">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2d5f6e"
              strokeWidth="1.7"
              className="w-5 h-5 shrink-0 mt-0.5"
            >
              <path d="M12 3 4 6v5c0 5.2 3.4 8.5 8 10 4.6-1.5 8-4.8 8-10V6l-8-3Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>

            <p className="text-xs text-[#315c65] leading-5">
              This portal is restricted to authorized Aevion.AI administrators.
              Your account is protected by secure authentication.
            </p>
          </div>

          <p className="text-center text-xs text-gray-500 mt-9">
            © {new Date().getFullYear()} Aevion.AI. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
};

export default AdminLogin;
