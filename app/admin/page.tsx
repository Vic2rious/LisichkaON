// ADMIN BOARD
//
// Two tabs:
//   - Attendance: check-ins for today / last 7 days / last 30 days / all time
//   - Members:    every registered profile (no emails, no passwords)
// Both load 20 rows at a time, with a "Load more" button.
//
// Security lives in Supabase, not here:
//   - Admins are listed by user id in the `admins` table.
//   - RLS on "Attendance", "profiles" and the profile-pictures bucket lets a
//     user read only their own data, unless public.is_admin() is true.
// The admin check in this file only decides which screen to show; it grants
// no access by itself.

"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/supabase";
import { LegalFooter } from "../components/LegalFooter";

const PAGE_SIZE = 20;
const PHOTO_LINK_SECONDS = 60 * 60; // photo links expire after 1 hour

type Tab = "attendance" | "members";
type Range = "today" | "week" | "month" | "all";

const RANGES: { value: Range; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "week", label: "Last 7 days" },
  { value: "month", label: "Last 30 days" },
  { value: "all", label: "All time" },
];

type AttendanceRow = {
  id: string;
  name: string | null;
  rehearsal_name: string | null;
  created_at: string;
};

type MemberRow = {
  id: string;
  created_at: string | null;
  name: string | null;
  birth_date: string | null; // stores the age range, e.g. "18-25"
  is_member: boolean | null;
  parental_consent: boolean | null;
  picture: string | null; // file path in the profile-pictures bucket
  basic_info: string[] | null; // [how they found us, experience, stage]
};

// Start of the selected period, or null for "all time"
function rangeStart(range: Range): string | null {
  const d = new Date();
  if (range === "all") return null;
  if (range === "today") {
    d.setHours(0, 0, 0, 0);
  } else {
    d.setDate(d.getDate() - (range === "week" ? 7 : 30));
  }
  return d.toISOString();
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString([], {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const tabClass = (active: boolean) =>
  `px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
    active
      ? "bg-orange-400 text-black"
      : "text-zinc-600 hover:bg-zinc-100"
  }`;

const chipClass = (active: boolean) =>
  `px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
    active
      ? "border-orange-400 bg-orange-400/15 text-orange-700"
      : "border-zinc-200 text-zinc-600 hover:border-orange-300"
  }`;

export default function AdminPage() {
  const [checking, setChecking] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(
    null
  );
  const [isAdmin, setIsAdmin] = useState(false);
  const [tab, setTab] = useState<Tab>("attendance");

  // Sign-in form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  // Attendance tab
  const [range, setRange] = useState<Range>("today");
  const [rows, setRows] = useState<AttendanceRow[]>([]);
  const [rowsTotal, setRowsTotal] = useState(0);
  const [loadingRows, setLoadingRows] = useState(false);
  const [boardError, setBoardError] = useState("");
  const attendanceRequest = useRef(0);

  // Members tab
  const [members, setMembers] = useState<MemberRow[]>([]);
  const [membersTotal, setMembersTotal] = useState(0);
  const [membersLoaded, setMembersLoaded] = useState(false);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [membersError, setMembersError] = useState("");
  const [photoUrls, setPhotoUrls] = useState<Record<string, string>>(
    {}
  );
  const membersRequest = useRef(0);

  // Load one page of attendance. offset 0 replaces the list, otherwise
  // the page is appended ("Load more").
  const loadAttendance = useCallback(
    async (selected: Range, offset: number) => {
      const request = ++attendanceRequest.current;
      setLoadingRows(true);
      setBoardError("");

      let query = supabase
        .from("Attendance")
        .select("id, name, rehearsal_name, created_at", {
          count: "exact",
        })
        .order("created_at", { ascending: false })
        .range(offset, offset + PAGE_SIZE - 1);

      const start = rangeStart(selected);
      if (start) query = query.gte("created_at", start);

      const { data, error, count } = await query;

      // Ignore answers to requests that were replaced by a newer one
      if (request !== attendanceRequest.current) return;

      if (error) {
        setBoardError(error.message);
        if (offset === 0) setRows([]);
      } else {
        const page = data ?? [];
        setRows((prev) => (offset === 0 ? page : [...prev, ...page]));
        setRowsTotal(count ?? 0);
      }

      setLoadingRows(false);
    },
    []
  );

  // Load one page of members, plus short-lived links to their photos.
  const loadMembers = useCallback(async (offset: number) => {
    const request = ++membersRequest.current;
    setLoadingMembers(true);
    setMembersError("");

    const { data, error, count } = await supabase
      .from("profiles")
      .select(
        "id, created_at, name, birth_date, is_member, parental_consent, picture, basic_info",
        { count: "exact" }
      )
      .order("created_at", { ascending: false })
      .range(offset, offset + PAGE_SIZE - 1);

    if (request !== membersRequest.current) return;

    if (error) {
      setMembersError(error.message);
      if (offset === 0) setMembers([]);
      setLoadingMembers(false);
      return;
    }

    const page = data ?? [];
    setMembers((prev) => (offset === 0 ? page : [...prev, ...page]));
    setMembersTotal(count ?? 0);
    setMembersLoaded(true);
    setLoadingMembers(false);

    // The photo bucket is private, so ask for temporary signed links.
    const paths = page
      .map((m) => m.picture)
      .filter((p): p is string => !!p && !p.startsWith("http"));

    if (paths.length > 0) {
      const { data: signed } = await supabase.storage
        .from("profile-pictures")
        .createSignedUrls(paths, PHOTO_LINK_SECONDS);

      if (request !== membersRequest.current || !signed) return;

      const urls: Record<string, string> = {};
      for (const s of signed) {
        if (s.path && s.signedUrl) urls[s.path] = s.signedUrl;
      }
      setPhotoUrls((prev) => ({ ...prev, ...urls }));
    }
  }, []);

  // Work out whether the signed-in user is an admin, then load the board.
  // RLS only lets a user see their own row in `admins`, so this returns a
  // row only for admins.
  const resolveUser = useCallback(
    async (user: User | null) => {
      if (!user) {
        setUserEmail(null);
        setIsAdmin(false);
        setChecking(false);
        return;
      }

      const { data: adminRow } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      const admin = adminRow !== null;
      setUserEmail(user.email ?? null);
      setIsAdmin(admin);
      setChecking(false);

      if (admin) {
        await loadAttendance("today", 0);
      }
    },
    [loadAttendance]
  );

  // Check for an existing session on mount
  useEffect(() => {
    supabase.auth
      .getUser()
      .then(({ data }) => resolveUser(data.user));
  }, [resolveUser]);

  async function signIn() {
    setAuthError("");
    setSigningIn(true);

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      setAuthError(error.message);
      setSigningIn(false);
      return;
    }

    await resolveUser(data.user);
    setSigningIn(false);
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUserEmail(null);
    setIsAdmin(false);
    setEmail("");
    setPassword("");
    setTab("attendance");
    setRange("today");
    setRows([]);
    setRowsTotal(0);
    setMembers([]);
    setMembersTotal(0);
    setMembersLoaded(false);
    setPhotoUrls({});
  }

  function selectRange(next: Range) {
    if (next === range) return;
    setRange(next);
    setRows([]);
    setRowsTotal(0);
    loadAttendance(next, 0);
  }

  function selectTab(next: Tab) {
    setTab(next);
    if (next === "members" && !membersLoaded && !loadingMembers) {
      loadMembers(0);
    }
  }

  function refresh() {
    if (tab === "attendance") {
      loadAttendance(range, 0);
    } else {
      loadMembers(0);
    }
  }

  const rangeLabel =
    RANGES.find((r) => r.value === range)?.label ?? "";

  return (
    <main className="min-h-screen bg-[#f8f8f6] relative overflow-hidden flex items-start sm:items-center justify-center px-4 py-8">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,146,60,0.18),transparent_40%)]" />
      <div className="absolute -top-24 -left-20 w-72 h-72 bg-red-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-500/10 blur-3xl rounded-full" />

      <div className="relative z-10 w-full max-w-5xl">
        <div className="backdrop-blur-xl bg-white/80 border border-orange-200 rounded-3xl p-6 sm:p-8 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
              🦊 Admin Board
            </h1>
            {userEmail && (
              <button
                onClick={signOut}
                className="text-sm text-zinc-500 hover:text-orange-500 transition-colors whitespace-nowrap"
              >
                Sign out
              </button>
            )}
          </div>

          {/* Loading session */}
          {checking && (
            <p className="text-sm text-zinc-500">Loading…</p>
          )}

          {/* Not signed in → sign-in form */}
          {!checking && !userEmail && (
            <div className="flex flex-col gap-4 max-w-md">
              <p className="text-sm text-zinc-600">
                Sign in with an admin account to view the
                board.
              </p>

              <div className="flex flex-col gap-2">
                <label className="text-sm text-zinc-700">
                  Email
                </label>
                <input
                  className="bg-white border border-zinc-200 focus:border-orange-400/60 focus:ring-4 focus:ring-orange-400/10 outline-none transition-all duration-300 rounded-2xl px-4 py-3 text-zinc-900 placeholder:text-zinc-400"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm text-zinc-700">
                  Password
                </label>
                <input
                  className="bg-white border border-zinc-200 focus:border-orange-400/60 focus:ring-4 focus:ring-orange-400/10 outline-none transition-all duration-300 rounded-2xl px-4 py-3 text-zinc-900 placeholder:text-zinc-400"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") signIn();
                  }}
                />
              </div>

              <button
                onClick={signIn}
                disabled={signingIn}
                className="mt-2 rounded-2xl bg-orange-400 text-black font-bold py-3.5 px-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(251,146,60,0.45)] disabled:opacity-50 disabled:hover:scale-100"
              >
                {signingIn ? "Signing in…" : "Sign In"}
              </button>

              {authError && (
                <div className="rounded-2xl border border-red-500/40 bg-red-500/10 text-red-700 px-4 py-3 text-sm">
                  {authError}
                </div>
              )}
            </div>
          )}

          {/* Signed in but not an admin */}
          {!checking && userEmail && !isAdmin && (
            <div className="rounded-2xl border border-red-500/40 bg-red-500/10 text-red-700 px-4 py-3 text-sm">
              Access denied. <strong>{userEmail}</strong> is
              not an admin account.
            </div>
          )}

          {/* Admin board */}
          {isAdmin && (
            <div className="flex flex-col gap-4">
              {/* Tabs */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div
                  role="tablist"
                  className="inline-flex gap-1 rounded-2xl bg-zinc-50 border border-zinc-200 p-1"
                >
                  <button
                    role="tab"
                    aria-selected={tab === "attendance"}
                    onClick={() => selectTab("attendance")}
                    className={tabClass(tab === "attendance")}
                  >
                    Attendance
                  </button>
                  <button
                    role="tab"
                    aria-selected={tab === "members"}
                    onClick={() => selectTab("members")}
                    className={tabClass(tab === "members")}
                  >
                    Members
                  </button>
                </div>

                <button
                  onClick={refresh}
                  disabled={
                    tab === "attendance"
                      ? loadingRows
                      : loadingMembers
                  }
                  className="text-sm rounded-xl bg-zinc-100 hover:bg-zinc-200 transition-colors px-3 py-1.5 text-zinc-700 disabled:opacity-50"
                >
                  Refresh
                </button>
              </div>

              {/* ── Attendance tab ── */}
              {tab === "attendance" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {RANGES.map((r) => (
                      <button
                        key={r.value}
                        onClick={() => selectRange(r.value)}
                        aria-pressed={range === r.value}
                        className={chipClass(range === r.value)}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>

                  <span className="text-sm text-zinc-600">
                    {loadingRows && rows.length === 0
                      ? "Loading…"
                      : `${rowsTotal} ${
                          rowsTotal === 1
                            ? "check-in"
                            : "check-ins"
                        } · ${rangeLabel}`}
                  </span>

                  {boardError && (
                    <div className="rounded-2xl border border-red-500/40 bg-red-500/10 text-red-700 px-4 py-3 text-sm">
                      {boardError}
                    </div>
                  )}

                  {!loadingRows &&
                    !boardError &&
                    rows.length === 0 && (
                      <p className="text-sm text-zinc-500 py-8 text-center">
                        No attendance recorded for this
                        period.
                      </p>
                    )}

                  {rows.length > 0 && (
                    <div className="overflow-x-auto rounded-2xl border border-zinc-200">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-zinc-50 text-zinc-500">
                          <tr>
                            <th className="px-4 py-3 font-medium">
                              Name
                            </th>
                            <th className="px-4 py-3 font-medium">
                              Rehearsal
                            </th>
                            {range !== "today" && (
                              <th className="px-4 py-3 font-medium whitespace-nowrap">
                                Date
                              </th>
                            )}
                            <th className="px-4 py-3 font-medium whitespace-nowrap">
                              Time
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                          {rows.map((row) => (
                            <tr
                              key={row.id}
                              className="bg-white hover:bg-orange-400/5 transition-colors"
                            >
                              <td className="px-4 py-3 text-zinc-900 font-medium whitespace-nowrap">
                                {row.name || "—"}
                              </td>
                              <td className="px-4 py-3 text-zinc-600 whitespace-nowrap">
                                {row.rehearsal_name || "—"}
                              </td>
                              {range !== "today" && (
                                <td className="px-4 py-3 text-zinc-500 whitespace-nowrap tabular-nums">
                                  {formatDate(row.created_at)}
                                </td>
                              )}
                              <td className="px-4 py-3 text-zinc-500 whitespace-nowrap tabular-nums">
                                {formatTime(row.created_at)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {rows.length > 0 && (
                    <LoadMore
                      shown={rows.length}
                      total={rowsTotal}
                      loading={loadingRows}
                      onClick={() =>
                        loadAttendance(range, rows.length)
                      }
                    />
                  )}
                </div>
              )}

              {/* ── Members tab ── */}
              {tab === "members" && (
                <div className="flex flex-col gap-4">
                  <span className="text-sm text-zinc-600">
                    {loadingMembers && members.length === 0
                      ? "Loading…"
                      : `${membersTotal} registered ${
                          membersTotal === 1
                            ? "person"
                            : "people"
                        }`}
                  </span>

                  {membersError && (
                    <div className="rounded-2xl border border-red-500/40 bg-red-500/10 text-red-700 px-4 py-3 text-sm">
                      {membersError}
                    </div>
                  )}

                  {!loadingMembers &&
                    !membersError &&
                    membersLoaded &&
                    members.length === 0 && (
                      <p className="text-sm text-zinc-500 py-8 text-center">
                        Nobody has registered yet.
                      </p>
                    )}

                  {members.length > 0 && (
                    <div className="overflow-x-auto rounded-2xl border border-zinc-200">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-zinc-50 text-zinc-500">
                          <tr>
                            <th className="px-4 py-3 font-medium">
                              Photo
                            </th>
                            <th className="px-4 py-3 font-medium">
                              Name
                            </th>
                            <th className="px-4 py-3 font-medium whitespace-nowrap">
                              Age
                            </th>
                            <th className="px-4 py-3 font-medium">
                              Member
                            </th>
                            <th className="px-4 py-3 font-medium whitespace-nowrap">
                              Parent consent
                            </th>
                            <th className="px-4 py-3 font-medium whitespace-nowrap">
                              Found us via
                            </th>
                            <th className="px-4 py-3 font-medium">
                              Experience
                            </th>
                            <th className="px-4 py-3 font-medium whitespace-nowrap">
                              On stage
                            </th>
                            <th className="px-4 py-3 font-medium">
                              Registered
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                          {members.map((m) => {
                            const photo = m.picture
                              ? photoUrls[m.picture]
                              : undefined;
                            const [referral, experience, stage] =
                              m.basic_info ?? [];
                            const minor = m.birth_date === "0-18";

                            return (
                              <tr
                                key={m.id}
                                className="bg-white hover:bg-orange-400/5 transition-colors"
                              >
                                <td className="px-4 py-2">
                                  {photo ? (
                                    <a
                                      href={photo}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      title="Open full photo"
                                    >
                                      <Image
                                        src={photo}
                                        alt={m.name ?? "Profile photo"}
                                        width={40}
                                        height={40}
                                        unoptimized
                                        className="w-10 h-10 rounded-xl object-cover border border-zinc-200"
                                      />
                                    </a>
                                  ) : (
                                    <div className="w-10 h-10 rounded-xl bg-zinc-100" />
                                  )}
                                </td>
                                <td className="px-4 py-3 text-zinc-900 font-medium whitespace-nowrap">
                                  {m.name || "—"}
                                </td>
                                <td className="px-4 py-3 text-zinc-600 whitespace-nowrap">
                                  {m.birth_date || "—"}
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                  {m.is_member ? (
                                    <span className="rounded-full bg-green-500/10 text-green-700 px-2 py-0.5 text-xs font-medium">
                                      Member
                                    </span>
                                  ) : (
                                    <span className="rounded-full bg-zinc-100 text-zinc-500 px-2 py-0.5 text-xs font-medium">
                                      Guest
                                    </span>
                                  )}
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                  {!minor ? (
                                    <span className="text-zinc-400">
                                      —
                                    </span>
                                  ) : m.parental_consent ? (
                                    <span className="rounded-full bg-green-500/10 text-green-700 px-2 py-0.5 text-xs font-medium">
                                      Yes
                                    </span>
                                  ) : (
                                    <span className="rounded-full bg-red-500/10 text-red-700 px-2 py-0.5 text-xs font-medium">
                                      Missing
                                    </span>
                                  )}
                                </td>
                                <td className="px-4 py-3 text-zinc-600 whitespace-nowrap">
                                  {referral || "—"}
                                </td>
                                <td className="px-4 py-3 text-zinc-600 whitespace-nowrap">
                                  {experience || "—"}
                                </td>
                                <td className="px-4 py-3 text-zinc-600 whitespace-nowrap">
                                  {stage || "—"}
                                </td>
                                <td className="px-4 py-3 text-zinc-500 whitespace-nowrap tabular-nums">
                                  {m.created_at
                                    ? formatDate(m.created_at)
                                    : "—"}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {members.length > 0 && (
                    <LoadMore
                      shown={members.length}
                      total={membersTotal}
                      loading={loadingMembers}
                      onClick={() => loadMembers(members.length)}
                    />
                  )}
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-sm text-zinc-500 hover:text-orange-500 transition-colors"
            >
              ← Back to login
            </Link>
          </div>

          <LegalFooter />
        </div>
      </div>
    </main>
  );
}

// "Showing 20 of 57 · Load 20 more"
function LoadMore({
  shown,
  total,
  loading,
  onClick,
}: {
  shown: number;
  total: number;
  loading: boolean;
  onClick: () => void;
}) {
  const remaining = total - shown;

  return (
    <div className="flex items-center justify-center gap-3 flex-wrap text-sm">
      <span className="text-zinc-500 tabular-nums">
        Showing {shown} of {total}
      </span>
      {remaining > 0 && (
        <button
          onClick={onClick}
          disabled={loading}
          className="rounded-xl border border-orange-300 text-orange-700 hover:bg-orange-400/10 transition-colors px-3 py-1.5 font-medium disabled:opacity-50"
        >
          {loading
            ? "Loading…"
            : `Load ${Math.min(PAGE_SIZE, remaining)} more`}
        </button>
      )}
    </div>
  );
}
