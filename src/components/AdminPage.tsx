import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  RefreshCw,
  TrendingUp,
  Users,
} from 'lucide-react';
import mxLogoImg from '../assets/images/public/MX logo - alt2 1.png';

interface PageVisitStat {
  pageKey: string;
  pageLabel: string;
  visitCount: number;
  lastVisitedAt: string | null;
}

interface AdminAnalyticsResponse {
  adminEmail: string;
  uniqueVisitors: number;
  totalVisits: number;
  totalPageViews: number;
  recentVisitors24h: number;
  mostVisitedPage: PageVisitStat | null;
  pages: PageVisitStat[];
}

interface AdminPageProps {
  onBackToSite: () => void;
}

function formatTimestamp(isoString: string | null): string {
  if (!isoString) return 'No visits yet';
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return 'No visits yet';
  return new Intl.DateTimeFormat('en-PH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(parsed);
}

export const AdminPage: React.FC<AdminPageProps> = ({ onBackToSite }) => {
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [signedInEmail, setSignedInEmail] = useState<string>('');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [analytics, setAnalytics] = useState<AdminAnalyticsResponse | null>(null);
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false);

  const fetchAnalytics = useCallback(async (token: string) => {
    setIsLoadingAnalytics(true);
    setAnalyticsError(null);
    try {
      const response = await fetch('/api/admin/analytics', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = (await response.json().catch(() => ({}))) as Partial<AdminAnalyticsResponse> & {
        error?: string;
      };

      if (response.status === 401) {
        setAdminToken(null);
        setSignedInEmail('');
        setAnalytics(null);
        setLoginError(data.error || 'Your admin session expired. Please sign in again.');
        return;
      }

      if (!response.ok) {
        setAnalyticsError(data.error || 'Unable to load visitor analytics.');
        return;
      }

      setAnalytics({
        adminEmail: data.adminEmail || '',
        uniqueVisitors: Number(data.uniqueVisitors ?? 0),
        totalVisits: Number(data.totalVisits ?? 0),
        totalPageViews: Number(data.totalPageViews ?? 0),
        recentVisitors24h: Number(data.recentVisitors24h ?? 0),
        mostVisitedPage: data.mostVisitedPage ?? null,
        pages: Array.isArray(data.pages) ? data.pages : [],
      });
    } catch {
      setAnalyticsError('Network error while loading visitor analytics.');
    } finally {
      setIsLoadingAnalytics(false);
    }
  }, []);

  useEffect(() => {
    if (adminToken) {
      void fetchAnalytics(adminToken);
    }
  }, [adminToken, fetchAnalytics]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        authenticated?: boolean;
        email?: string;
        token?: string;
        error?: string;
      };

      if (!response.ok || !data.token) {
        setLoginError(data.error || 'Invalid email or password.');
        return;
      }

      setAdminToken(data.token);
      setSignedInEmail(data.email || email.trim());
      setPassword('');
    } catch {
      setLoginError('Unable to reach the server. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = () => {
    setAdminToken(null);
    setSignedInEmail('');
    setAnalytics(null);
    setAnalyticsError(null);
    setPassword('');
  };

  const maxPageViews = Math.max(
    1,
    ...(analytics?.pages.map((p) => p.visitCount) ?? [0])
  );

  return (
    <div className="min-h-[100dvh] w-full bg-[#180803] text-slate-100 relative overflow-x-hidden flex flex-col">
      {/* Shared MusicMax Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#180803]">
        <img
          src="/background (2).webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover brightness-95"
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 w-full border-b border-white/10 bg-neutral-950/75 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={mxLogoImg}
              alt="MusicMax"
              className="h-8 w-auto object-contain shrink-0"
            />
            <div className="h-5 w-px bg-white/15 hidden sm:block" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-orange-400 truncate">
              Admin Insights
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Site</span>
            </button>

            {adminToken && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-400/30 text-xs font-bold uppercase tracking-wider text-red-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 flex flex-col justify-center">
        {!adminToken ? (
          <div className="w-full max-w-md mx-auto rounded-3xl bg-neutral-950/85 border border-white/15 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.75)] p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col items-center text-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-400/35 flex items-center justify-center text-orange-400">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="text-2xl font-black font-display tracking-tight text-white">
                Admin Sign In
              </h1>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                Sign in with your MusicMax administrator credentials to view visitor counts and top visited pages.
              </p>
            </div>

            {loginError && (
              <div
                role="alert"
                className="rounded-xl bg-red-500/15 border border-red-400/35 px-4 py-3 text-xs sm:text-sm font-medium text-red-200"
              >
                {loginError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-400 mb-1.5"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@musicmax.ph"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-400 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-4 pr-11 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-orange-400 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/55 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="mt-2 w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg shadow-orange-950/40 cursor-pointer"
              >
                {isLoggingIn ? 'Verifying...' : 'Sign In to Dashboard'}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col gap-6 sm:gap-8 my-auto">
            {/* Dashboard Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-neutral-950/80 border border-white/15 backdrop-blur-xl p-5 sm:p-6">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-orange-400">
                  Signed in as {analytics?.adminEmail || signedInEmail}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
                  Website Traffic &amp; Page Insights
                </h1>
              </div>

              <button
                type="button"
                onClick={() => void fetchAnalytics(adminToken)}
                disabled={isLoadingAnalytics}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-orange-500 text-slate-950 hover:text-white font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60 self-start sm:self-auto"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isLoadingAnalytics ? 'animate-spin' : ''}`}
                />
                <span>{isLoadingAnalytics ? 'Refreshing...' : 'Refresh Stats'}</span>
              </button>
            </div>

            {analyticsError && (
              <div
                role="alert"
                className="rounded-2xl bg-red-500/15 border border-red-400/35 px-5 py-4 text-sm font-medium text-red-200"
              >
                {analyticsError}
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-neutral-950/80 border border-white/15 backdrop-blur-xl p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between text-white/60">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Website Visitors
                  </span>
                  <Users className="w-4 h-4 text-orange-400" />
                </div>
                <p className="text-3xl sm:text-4xl font-black font-display text-white tabular-nums">
                  {analytics ? analytics.uniqueVisitors.toLocaleString() : '—'}
                </p>
                <p className="text-xs text-white/55">
                  Unique visitors who have visited MusicMax
                </p>
              </div>

              <div className="rounded-2xl bg-neutral-950/80 border border-white/15 backdrop-blur-xl p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between text-white/60">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Total Visits
                  </span>
                  <Activity className="w-4 h-4 text-orange-400" />
                </div>
                <p className="text-3xl sm:text-4xl font-black font-display text-white tabular-nums">
                  {analytics ? analytics.totalVisits.toLocaleString() : '—'}
                </p>
                <p className="text-xs text-white/55">
                  {analytics
                    ? `${analytics.recentVisitors24h.toLocaleString()} active in last 24 hours`
                    : 'Loading activity'}
                </p>
              </div>

              <div className="rounded-2xl bg-neutral-950/80 border border-white/15 backdrop-blur-xl p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between text-white/60">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Total Page Views
                  </span>
                  <BarChart3 className="w-4 h-4 text-orange-400" />
                </div>
                <p className="text-3xl sm:text-4xl font-black font-display text-white tabular-nums">
                  {analytics ? analytics.totalPageViews.toLocaleString() : '—'}
                </p>
                <p className="text-xs text-white/55">
                  Combined views across all site sections
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-orange-500/20 to-neutral-950/90 border border-orange-400/40 backdrop-blur-xl p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between text-orange-300">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Most Visited Page
                  </span>
                  <TrendingUp className="w-4 h-4 text-orange-400" />
                </div>
                <p className="text-2xl sm:text-3xl font-black font-display text-white truncate">
                  {analytics?.mostVisitedPage
                    ? analytics.mostVisitedPage.pageLabel
                    : 'No data yet'}
                </p>
                <p className="text-xs text-orange-200/80">
                  {analytics?.mostVisitedPage
                    ? `${analytics.mostVisitedPage.visitCount.toLocaleString()} visits (${Math.round(
                        (analytics.mostVisitedPage.visitCount /
                          Math.max(1, analytics.totalPageViews)) *
                          100
                      )}% of views)`
                    : 'Waiting for first visitor activity'}
                </p>
              </div>
            </div>

            {/* Most Visited Pages Breakdown */}
            <section className="rounded-2xl bg-neutral-950/85 border border-white/15 backdrop-blur-xl p-5 sm:p-7 flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-black font-display text-white">
                    Usually Visited Pages
                  </h2>
                  <p className="text-xs sm:text-sm text-white/60">
                    Ranked by visitor traffic so you can see where people spend time most on MusicMax.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {(analytics?.pages ?? []).map((page, index) => {
                  const pctOfTotal =
                    analytics && analytics.totalPageViews > 0
                      ? Math.round((page.visitCount / analytics.totalPageViews) * 100)
                      : 0;
                  const barWidth =
                    page.visitCount > 0
                      ? Math.max(6, Math.round((page.visitCount / maxPageViews) * 100))
                      : 0;
                  const isTop = index === 0 && page.visitCount > 0;

                  return (
                    <div
                      key={page.pageKey}
                      className={`rounded-xl border p-4 flex flex-col gap-3 transition-colors ${
                        isTop
                          ? 'bg-orange-500/10 border-orange-400/40'
                          : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black tabular-nums ${
                              isTop
                                ? 'bg-orange-500 text-slate-950'
                                : 'bg-white/10 text-white/80'
                            }`}
                          >
                            #{index + 1}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm sm:text-base font-extrabold text-white">
                                {page.pageLabel}
                              </span>
                              {isTop && (
                                <span className="px-2 py-0.5 rounded bg-orange-500/20 border border-orange-400/35 text-[10px] font-bold uppercase tracking-wider text-orange-300">
                                  Most Visited
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-white/45">
                              Last visited: {formatTimestamp(page.lastVisitedAt)}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-lg sm:text-xl font-black text-white tabular-nums">
                            {page.visitCount.toLocaleString()}
                          </span>
                          <span className="ml-1.5 text-xs text-white/55 font-medium">
                            visits ({pctOfTotal}%)
                          </span>
                        </div>
                      </div>

                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isTop ? 'bg-orange-400' : 'bg-white/50'
                          }`}
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPage;
