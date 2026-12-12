import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { OFFICIAL_LOGO_PATH } from '../../content/defaultContent';
import { isValidAdminEmail, isValidAdminPassword } from '../../utils/validation';
import { SeoHead } from '../../components/SeoHead';

export const AdminLoginPage: React.FC = () => {
  const { authReady, needsSetup, user, signInWithCredentials, setupInitialAdmin } = useCms();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (authReady && user) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidAdminEmail(normalizedEmail)) {
      setErrorMsg('Please enter a valid administrator email address.');
      return;
    }
    if (!isValidAdminPassword(password)) {
      setErrorMsg('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (needsSetup) {
        await setupInitialAdmin(normalizedEmail, password);
      } else {
        await signInWithCredentials(normalizedEmail, password);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={needsSetup ? 'Initial Setup — Brandline IT' : 'Sign In — Brandline IT'}
        description="Authorized team sign in."
        noIndex
      />
      <section className="min-h-[82vh] bg-[#F7F3FF] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-2xl bg-white border border-[#642D92]/18 shadow-[0_12px_36px_rgba(36,8,76,0.1)] overflow-hidden">
          {/* Deep Purple Logo Header Bar */}
          <div className="bg-[#24084C] px-8 py-7 flex flex-col items-center justify-center border-b border-[#642D92]/30">
            <img
              src={OFFICIAL_LOGO_PATH}
              alt="Brandline IT — Digital Solution, Real Growth"
              className="h-14 w-auto object-contain select-none"
            />
          </div>

          <form onSubmit={handleSubmit} className="p-7 sm:p-8 space-y-5" noValidate>
            <div className="space-y-1 text-center">
              <h1 className="text-2xl font-bold text-[#160535]">
                {needsSetup ? 'Initial Administrator Setup' : 'Administrator Sign In'}
              </h1>
              <p className="text-xs text-[#433262]">
                {needsSetup
                  ? 'Claim your primary administrator email and password (minimum 8 characters) to unlock the dashboard.'
                  : 'Enter your authorized email address and password to continue.'}
              </p>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#160535] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-[#642D92] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FBF9FF] border border-[#642D92]/25 text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#160535] mb-1.5"
              >
                {needsSetup ? 'Create Password (min 8 characters)' : 'Password'}
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-[#642D92] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={needsSetup ? 'Choose a strong password' : 'Enter password'}
                  className="w-full pl-10 pr-11 py-2.5 rounded-lg bg-[#FBF9FF] border border-[#642D92]/25 text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#642D92] hover:text-[#3B126B] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>
                {submitting
                  ? needsSetup
                    ? 'Creating Admin...'
                    : 'Signing In...'
                  : needsSetup
                  ? 'Create Admin & Sign In'
                  : 'Sign In'}
              </span>
            </button>
          </form>
        </div>
      </section>
    </>
  );
};
