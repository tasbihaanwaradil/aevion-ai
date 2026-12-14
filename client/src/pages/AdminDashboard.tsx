import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";
import api from "../configs/api";

interface Teacher {
  _id: string;
  name: string;
  email: string;
  isEmailVerified: boolean;
  createdAt: string;
}

interface TeacherResponse {
  teachers: Teacher[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalTeachers: number;
    limit: number;
  };
  statistics: {
    totalTeachers: number;
    verifiedTeachers: number;
    unverifiedTeachers: number;
  };
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { admin, logoutAdmin } = useAdminAuth();

  const [activeSection, setActiveSection] = useState("Overview");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Teacher management state
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [teacherSearch, setTeacherSearch] = useState("");
  const [teacherStatus, setTeacherStatus] = useState("all");
  const [teacherPage, setTeacherPage] = useState(1);
  const [teacherLoading, setTeacherLoading] = useState(false);
  const [teacherError, setTeacherError] = useState("");

  const [teacherPagination, setTeacherPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalTeachers: 0,
    limit: 10,
  });

  const [teacherStats, setTeacherStats] = useState({
    totalTeachers: 0,
    verifiedTeachers: 0,
    unverifiedTeachers: 0,
  });

  // Fetch teachers and statistics
  useEffect(() => {
    let cancelled = false;

    const fetchTeachers = async () => {
      setTeacherLoading(true);
      setTeacherError("");

      try {
        const response = await api.get("/api/admin/teachers", {
          params: {
            page: teacherPage,
            limit: 10,
            search: teacherSearch,
            status: teacherStatus,
          },
        });

        const result: TeacherResponse = response.data.data;

        if (cancelled) return;

        setTeachers(result.teachers);
        setTeacherPagination(result.pagination);
        setTeacherStats(result.statistics);
      } catch (error: any) {
        if (cancelled) return;

        console.error("Failed to fetch teachers:", error);

        setTeacherError(
          error.response?.data?.message ||
            "Unable to load teachers. Please try again.",
        );
      } finally {
        if (!cancelled) {
          setTeacherLoading(false);
        }
      }
    };

    fetchTeachers();

    return () => {
      cancelled = true;
    };
  }, [teacherPage, teacherSearch, teacherStatus]);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logoutAdmin();
      navigate("/AdminLogin", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const selectSection = (section: string) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    {
      name: "Overview",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="w-5 h-5"
        >
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="5" rx="1.5" />
          <rect x="13" y="10" width="8" height="11" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
        </svg>
      ),
    },
    {
      name: "Teacher Management",
      icon: (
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
      ),
    },
    {
      name: "Platform Analytics",
      icon: (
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
      ),
    },
    {
      name: "Settings",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="w-5 h-5"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
        </svg>
      ),
    },
  ];

  const renderSidebar = () => (
    <>
      <div className="px-5 pt-7 pb-8 border-b border-white/10">
        {/* Logo Container */}
        <div className="bg-white rounded-2xl px-4 py-3 shadow-lg flex items-center justify-center w-full">
          <img
            src="/assets/logo.svg"
            alt="Aevion.AI"
            className="h-14 w-auto max-w-full object-contain"
          />
        </div>

        <p className="text-xs text-white/70 mt-4 tracking-[0.12em] font-medium text-center">
          ADMINISTRATION PORTAL
        </p>
      </div>

      <div className="px-4 mt-8">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold px-3 mb-4">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => selectSection(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium text-left transition-all duration-200 ${
                activeSection === item.name
                  ? "bg-[#007a8c] text-white shadow-lg shadow-black/10"
                  : "text-white/65 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.icon}
              <span>{item.name}</span>

              {activeSection === item.name && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#7be0c3]" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4">
        <div className="rounded-xl bg-white/[0.07] border border-white/10 p-4 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-full bg-[#007a8c] flex items-center justify-center text-white font-semibold">
              {admin?.name?.charAt(0).toUpperCase() || "A"}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {admin?.name || "Administrator"}
              </p>
              <p className="text-xs text-white/50 truncate">{admin?.email}</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-200 hover:bg-red-500/15 transition disabled:opacity-50"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            className="w-5 h-5"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="m16 17 5-5-5-5M21 12H9" />
          </svg>
          {isLoggingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </>
  );

  const statCards = [
    {
      title: "Total Teachers",
      value: teacherStats.totalTeachers,
      description: "Registered teacher accounts",
      icon: "users",
      color: "bg-[#e8f5f4] text-[#007a8c]",
    },
    {
      title: "Verified Teachers",
      value: teacherStats.verifiedTeachers,
      description: "Verified teacher accounts",
      icon: "shield",
      color: "bg-[#edf2ff] text-[#5278bd]",
    },
    {
      title: "Platform Status",
      value: "Online",
      description: "Admin portal is active",
      icon: "activity",
      color: "bg-[#eaf8f1] text-[#27966b]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#172b3a] flex">
      {/* Desktop Sidebar */}
      <aside className="w-64 shrink-0 hidden md:flex flex-col bg-gradient-to-b from-[#0c4a6e] to-[#0A1238]">
        {renderSidebar()}
      </aside>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            aria-label="Close navigation"
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          <aside className="relative w-72 max-w-[85%] h-full flex flex-col bg-gradient-to-b from-[#0c4a6e] to-[#0A1238] shadow-2xl">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-5 right-4 text-white/70 hover:text-white text-2xl"
              aria-label="Close menu"
            >
              ×
            </button>
            {renderSidebar()}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-5 sm:px-8 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-[#0c4a6e]"
              aria-label="Open navigation"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="w-5 h-5"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#0A1238]">
                {activeSection}
              </h2>
              <p className="text-xs text-gray-500 mt-1 hidden sm:block">
                Aevion.AI / Administration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-800">
                {admin?.name || "Administrator"}
              </p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>

            <div className="h-10 w-10 rounded-full bg-[#e8f5f4] border border-[#b8e4df] flex items-center justify-center text-[#007a8c] font-semibold">
              {admin?.name?.charAt(0).toUpperCase() || "A"}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-5 sm:p-8 lg:p-10">
          {/* OVERVIEW */}
          {activeSection === "Overview" && (
            <>
              <div className="mb-8">
                <p className="text-sm font-medium text-[#007a8c] mb-2">
                  ADMINISTRATOR DASHBOARD
                </p>

                <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1238]">
                  Welcome back, {admin?.name || "Admin"}
                </h1>

                <p className="text-gray-500 text-sm mt-2">
                  Here's an overview of your Aevion.AI administration workspace.
                </p>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {statCards.map((card) => (
                  <div
                    key={card.title}
                    className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-500">
                        {card.title}
                      </p>

                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.color}`}
                      >
                        {card.icon === "users" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            className="w-5 h-5"
                          >
                            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="10" cy="7" r="4" />
                            <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                          </svg>
                        )}

                        {card.icon === "shield" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            className="w-5 h-5"
                          >
                            <path d="M12 3 4 6v5c0 5.2 3.4 8.5 8 10 4.6-1.5 8-4.8 8-10V6l-8-3Z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        )}

                        {card.icon === "activity" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            className="w-5 h-5"
                          >
                            <path d="M3 12h4l3-8 4 16 3-8h4" />
                          </svg>
                        )}
                      </div>
                    </div>

                    <h3 className="text-3xl font-bold text-[#0A1238] mt-5">
                      {card.value}
                    </h3>

                    <p className="text-xs text-gray-500 mt-2">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Overview Information */}
              <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#e8f5f4] flex items-center justify-center text-[#007a8c]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="w-6 h-6"
                    >
                      <path d="M12 8v4l3 2" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#0A1238]">
                      Administration Overview
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Platform management and monitoring
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 leading-7">
                  Your Aevion.AI Admin Portal is connected to the teacher
                  database. You can view registered teachers, monitor email
                  verification, and search teacher accounts through Teacher
                  Management.
                </p>
              </div>

              {/* Quick Access */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-[#0A1238] mb-4">
                  Quick Access
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => selectSection("Teacher Management")}
                    className="text-left bg-white border border-gray-200 rounded-xl p-5 hover:border-[#007a8c] hover:shadow-md transition-all"
                  >
                    <p className="font-semibold text-[#0A1238]">
                      Teacher Management
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Access teacher account management.
                    </p>
                    <span className="text-sm font-medium text-[#007a8c] inline-block mt-4">
                      Explore section →
                    </span>
                  </button>

                  <button
                    onClick={() => selectSection("Platform Analytics")}
                    className="text-left bg-white border border-gray-200 rounded-xl p-5 hover:border-[#007a8c] hover:shadow-md transition-all"
                  >
                    <p className="font-semibold text-[#0A1238]">
                      Platform Analytics
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      View platform monitoring and insights.
                    </p>
                    <span className="text-sm font-medium text-[#007a8c] inline-block mt-4">
                      Explore section →
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* TEACHER MANAGEMENT */}
          {activeSection === "Teacher Management" && (
            <div>
              <div className="mb-7">
                <p className="text-sm font-medium text-[#007a8c] mb-2">
                  USER ADMINISTRATION
                </p>

                <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1238]">
                  Teacher Management
                </h1>

                <p className="text-sm text-gray-500 mt-2">
                  View and monitor all registered Aevion.AI teachers.
                </p>
              </div>

              {/* Teacher Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
                {[
                  {
                    title: "Total Teachers",
                    value: teacherStats.totalTeachers,
                    color: "text-[#0A1238]",
                    background: "bg-[#e8f5f4]",
                  },
                  {
                    title: "Verified Teachers",
                    value: teacherStats.verifiedTeachers,
                    color: "text-green-600",
                    background: "bg-green-50",
                  },
                  {
                    title: "Unverified Teachers",
                    value: teacherStats.unverifiedTeachers,
                    color: "text-amber-600",
                    background: "bg-amber-50",
                  },
                ].map((stat) => (
                  <div
                    key={stat.title}
                    className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
                  >
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <h3 className={`text-3xl font-bold mt-3 ${stat.color}`}>
                      {teacherLoading ? "—" : stat.value}
                    </h3>
                    <div
                      className={`w-8 h-1 rounded-full mt-3 ${stat.background}`}
                    />
                  </div>
                ))}
              </div>

              {/* Search and Filter */}
              <div className="bg-white border border-gray-200 rounded-xl p-5 mb-5 shadow-sm">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-4-4" />
                    </svg>

                    <input
                      type="text"
                      value={teacherSearch}
                      onChange={(e) => {
                        setTeacherSearch(e.target.value);
                        setTeacherPage(1);
                      }}
                      placeholder="Search by teacher name or email..."
                      className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 text-sm outline-none focus:border-[#007a8c] focus:ring-2 focus:ring-[#007a8c]/10"
                    />
                  </div>

                  <select
                    value={teacherStatus}
                    onChange={(e) => {
                      setTeacherStatus(e.target.value);
                      setTeacherPage(1);
                    }}
                    className="border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#007a8c] bg-white"
                  >
                    <option value="all">All Teachers</option>
                    <option value="verified">Verified</option>
                    <option value="unverified">Unverified</option>
                  </select>
                </div>
              </div>

              {/* Teacher Table */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-[#0A1238]">
                      Registered Teachers
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Teacher accounts retrieved from MongoDB.
                    </p>
                  </div>

                  <span className="text-xs text-gray-500">
                    {teacherPagination.totalTeachers} records
                  </span>
                </div>

                {teacherLoading ? (
                  <div className="py-16 flex flex-col items-center">
                    <div className="w-9 h-9 border-4 border-[#007a8c]/20 border-t-[#007a8c] rounded-full animate-spin" />
                    <p className="text-sm text-gray-500 mt-4">
                      Loading teachers...
                    </p>
                  </div>
                ) : teacherError ? (
                  <div className="p-10 text-center">
                    <p className="text-sm text-red-600 mb-4">{teacherError}</p>

                    <button
                      onClick={() => setTeacherPage((page) => page)}
                      className="px-5 py-2 rounded-lg bg-[#007a8c] text-white text-sm hover:bg-[#006575]"
                    >
                      Retry
                    </button>
                  </div>
                ) : teachers.length === 0 ? (
                  <div className="py-16 text-center">
                    <div className="w-14 h-14 rounded-full bg-[#e8f5f4] text-[#007a8c] flex items-center justify-center mx-auto mb-4">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        className="w-7 h-7"
                      >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-4-4" />
                      </svg>
                    </div>

                    <p className="font-medium text-gray-700">
                      No teachers found
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Try changing your search or filter.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                          <tr>
                            <th className="px-6 py-4 font-semibold">Teacher</th>
                            <th className="px-6 py-4 font-semibold">Email</th>
                            <th className="px-6 py-4 font-semibold">
                              Verification
                            </th>
                            <th className="px-6 py-4 font-semibold">
                              Registered
                            </th>
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                          {teachers.map((teacher) => (
                            <tr
                              key={teacher._id}
                              className="hover:bg-gray-50 transition"
                            >
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#e8f5f4] text-[#007a8c] flex items-center justify-center font-semibold">
                                    {teacher.name?.charAt(0).toUpperCase() ||
                                      "T"}
                                  </div>

                                  <span className="text-sm font-medium text-gray-800 whitespace-nowrap">
                                    {teacher.name}
                                  </span>
                                </div>
                              </td>

                              <td className="px-6 py-4 text-sm text-gray-600">
                                {teacher.email}
                              </td>

                              <td className="px-6 py-4">
                                <span
                                  className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                                    teacher.isEmailVerified
                                      ? "bg-green-100 text-green-700"
                                      : "bg-amber-100 text-amber-700"
                                  }`}
                                >
                                  {teacher.isEmailVerified
                                    ? "Verified"
                                    : "Unverified"}
                                </span>
                              </td>

                              <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                                {teacher.createdAt
                                  ? new Date(
                                      teacher.createdAt,
                                    ).toLocaleDateString()
                                  : "N/A"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 border-t border-gray-200">
                      <p className="text-sm text-gray-500">
                        Page {teacherPagination.currentPage} of{" "}
                        {Math.max(1, teacherPagination.totalPages)} ·{" "}
                        {teacherPagination.totalTeachers} teachers
                      </p>

                      <div className="flex gap-2">
                        <button
                          disabled={teacherPage <= 1 || teacherLoading}
                          onClick={() => setTeacherPage((page) => page - 1)}
                          className="px-4 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-50"
                        >
                          Previous
                        </button>

                        <button
                          disabled={
                            teacherPage >= teacherPagination.totalPages ||
                            teacherLoading
                          }
                          onClick={() => setTeacherPage((page) => page + 1)}
                          className="px-4 py-2 text-sm bg-[#007a8c] text-white rounded-lg disabled:opacity-40 hover:bg-[#006575]"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* OTHER SECTIONS */}
          {(activeSection === "Platform Analytics" ||
            activeSection === "Settings") && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#e8f5f4] text-[#007a8c] flex items-center justify-center mb-5">
                {menuItems.find((item) => item.name === activeSection)?.icon}
              </div>

              <h3 className="text-xl font-semibold text-[#0A1238]">
                {activeSection}
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-6">
                This section is part of the Aevion.AI administration workspace
                and will be implemented in the next development stage.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
