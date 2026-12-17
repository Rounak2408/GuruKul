import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { SchoolMonogram } from '../../components/ui/SchoolMonogram';
import { SEOHead } from '../../components/ui/SEOHead';
import { Button } from '../../components/ui/Button';
import { ApiError } from '../../services/api';

export default function AdminLoginPage() {
  const { admin, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && admin) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to sign in. Check server connectivity.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0D1827] flex flex-col justify-center px-4 py-12">
      <SEOHead
        title="Admin Portal Sign In"
        description="Restricted administrative portal for Gurukul Central School."
        path="/admin/login"
        noIndex
      />

      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="flex justify-center">
            <SchoolMonogram variant="ivory" size="lg" />
          </div>
          <h1 className="mt-4 font-editorial text-3xl font-semibold text-[#F7F5EF]">
            Gurukul Central School
          </h1>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#D9C69F]">
            Administrative Portal · Restricted Access
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-[#B89A60]/35 bg-white p-8 shadow-2xl"
        >
          <div className="flex items-center gap-2 border-b border-[#E5E1D8] pb-4 mb-6">
            <Lock className="h-4 w-4 text-[#8F733D]" />
            <h2 className="font-editorial text-2xl font-medium text-[#14243A]">
              Administrator Sign In
            </h2>
          </div>

          {error && (
            <div
              className="mb-5 flex items-start gap-2.5 border border-[#9B2C2C]/35 bg-[#9B2C2C]/5 p-3.5 text-xs text-[#9B2C2C]"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]"
              >
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
                placeholder="admin@gurukulghosi.local"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-3 text-sm text-[#252B32] focus:border-[#14243A] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-7">
            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Authenticating…' : 'Sign In to Dashboard'}
            </Button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#F7F5EF]/75 hover:text-[#D9C69F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
