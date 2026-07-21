import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  User, 
  Building, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Sparkles,
  Zap,
  Check,
  FileSpreadsheet,
  KeyRound,
  UserCheck
} from 'lucide-react';

export default function LoginView({ onLoginSuccess, onNavigateConverter }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('User');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (mode === 'forgot') {
        setNotification({ 
          type: 'success', 
          msg: `Password reset link sent to ${email || 'your email address'}! Check your inbox.` 
        });
        setTimeout(() => { setMode('login'); setNotification(null); }, 3000);
        return;
      }

      const user = {
        id: `user-${Date.now()}`,
        name: name || (email ? email.split('@')[0] : 'Suraj Yadav'),
        email: email || 'suraj@enterprise.com',
        company: company || 'Enterprise Solutions',
        role: role || 'Admin',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      };

      setNotification({ type: 'success', msg: `Welcome back, ${user.name}! Redirecting...` });
      setTimeout(() => {
        onLoginSuccess(user);
        if (onNavigateConverter) onNavigateConverter();
      }, 900);
    }, 600);
  };

  const handleQuickLogin = (presetUser) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(presetUser);
      if (onNavigateConverter) onNavigateConverter();
    }, 400);
  };

  const DEMO_PRESETS = [
    {
      id: 'demo-admin',
      name: 'Suraj Yadav (Admin)',
      email: 'suraj.yadav@billapp.io',
      company: 'BillApp Global Inc',
      role: 'Admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'demo-finance',
      name: 'Sarah Connor',
      email: 'sarah.connor@cyberdyne.com',
      company: 'Cyberdyne Systems',
      role: 'Finance Manager',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-6 px-4">
      <div className="w-full max-w-5xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-300">
        
        {/* LEFT PANEL: SaaS Brand Showcase */}
        <div className="lg:col-span-5 bg-gradient-to-br from-brand-900 via-slate-900 to-indigo-950 p-8 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle Glow Backdrop Accents */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

          {/* Top Brand Info */}
          <div className="relative z-10 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-brand-500 to-blue-400 flex items-center justify-center shadow-lg shadow-brand-500/30 text-white">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl tracking-tight text-white flex items-center gap-2">
                  Invoice<span className="text-brand-400">PDF</span> AI
                </h3>
                <p className="text-xs text-slate-300 font-medium">Enterprise Invoice Processing</p>
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight text-slate-100">
                {mode === 'login' && 'Sign in to access your AI invoice converter platform.'}
                {mode === 'register' && 'Create your account and convert unlimited invoices.'}
                {mode === 'forgot' && 'Secure account recovery & password reset.'}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Extract line items, GST/VAT numbers, vendors, totals, and export directly to clean multi-sheet Excel files.
              </p>
            </div>

            {/* Feature Highlights Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3 text-xs text-slate-200 font-medium bg-white/5 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
                <div className="h-6 w-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Check className="h-4 w-4" />
                </div>
                <span>99.8% AI Invoice Field Extraction Accuracy</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-slate-200 font-medium bg-white/5 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
                <div className="h-6 w-6 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center">
                  <Zap className="h-4 w-4" />
                </div>
                <span>Built-in Scanned PDF Tesseract OCR Engine</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-slate-200 font-medium bg-white/5 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
                <div className="h-6 w-6 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span>256-Bit Encrypted Local Storage Privacy</span>
              </div>
            </div>
          </div>

          {/* Quick Preset Accounts Selector */}
          <div className="relative z-10 pt-8 border-t border-slate-800/80">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <UserCheck className="h-3.5 w-3.5 text-brand-400" />
              <span>1-Click Demo Login</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DEMO_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleQuickLogin(preset)}
                  className="flex items-center space-x-2.5 p-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 transition-all text-left group"
                >
                  <img src={preset.avatar} alt={preset.name} className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/20" />
                  <div className="overflow-hidden text-ellipsis whitespace-nowrap">
                    <div className="text-xs font-bold text-white group-hover:text-brand-300 transition-colors">{preset.name}</div>
                    <div className="text-[10px] text-slate-300">{preset.role}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: Dynamic Authentication Form */}
        <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-slate-900">
          
          {/* Header & Tabs */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                {mode === 'login' && 'Sign In to Account'}
                {mode === 'register' && 'Create New Account'}
                {mode === 'forgot' && 'Reset Password'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {mode === 'login' && 'Enter your login details to access your workspace'}
                {mode === 'register' && 'Fill out your details to get started in seconds'}
                {mode === 'forgot' && 'We will send a reset token to your registered email'}
              </p>
            </div>

            {/* Mode Switch Pills */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  mode === 'login'
                    ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  mode === 'register'
                    ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Feedback Banner */}
          {notification && (
            <div className={`mb-5 p-3.5 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-fade-in ${
              notification.type === 'success' 
                ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' 
                : 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
            }`}>
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{notification.msg}</span>
            </div>
          )}

          {/* Social OAuth Buttons */}
          {mode !== 'forgot' && (
            <div className="space-y-3 mb-6">
              <button
                type="button"
                onClick={() => handleQuickLogin(DEMO_PRESETS[0])}
                className="w-full flex items-center justify-center space-x-3 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-all shadow-sm"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-slate-800"></div></div>
                <div className="relative flex justify-center text-[11px] font-semibold text-slate-400 uppercase bg-white dark:bg-slate-900 px-3">
                  Or with account email
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {mode === 'register' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Suraj Yadav"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Company / Organization</label>
                  <div className="relative">
                    <Building className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="BillApp Solutions"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="suraj@billapp.io"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-xs text-brand-600 dark:text-brand-400 hover:underline font-semibold"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Account Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none dark:text-white font-medium"
                >
                  <option value="Admin">Admin (Full Access & Settings)</option>
                  <option value="Finance Manager">Finance Manager (Upload & Export)</option>
                  <option value="User">Standard User (Converter Access)</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-lg shadow-brand-500/25 transition-all mt-3 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Authenticating...</span>
                </div>
              ) : (
                <>
                  <span>
                    {mode === 'login' && 'Sign In to Workspace'}
                    {mode === 'register' && 'Create Account'}
                    {mode === 'forgot' && 'Send Reset Email'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="text-center mt-6 text-xs text-slate-500 dark:text-slate-400">
            {mode === 'login' ? (
              <p>
                Don't have an account yet?{' '}
                <button onClick={() => setMode('register')} className="text-brand-600 dark:text-brand-400 font-bold hover:underline">
                  Create One Free
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button onClick={() => setMode('login')} className="text-brand-600 dark:text-brand-400 font-bold hover:underline">
                  Back to Sign In
                </button>
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
