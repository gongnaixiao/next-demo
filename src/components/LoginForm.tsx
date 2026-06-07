import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, LogIn, ShieldAlert, Sparkles } from 'lucide-react';
import { User } from '../types';

interface LoginFormProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!email || !email.includes('@')) {
      setError('请输入有效的电子邮箱地址');
      return;
    }
    if (!password || password.length < 6) {
      setError('密码强度不足，长度不能少于6位');
      return;
    }

    setLoading(true);

    // Simulate Network Request
    setTimeout(() => {
      setLoading(false);
      
      // We accept any demo account or admin details
      // Preset admin account: admin@example.com / password123
      const isPreset = email.toLowerCase() === 'admin@example.com' && password === 'admin123';
      
      const loggedUser: User = {
        username: isPreset ? '超级管理员' : email.split('@')[0],
        email: email.toLowerCase(),
        avatar: isPreset 
          ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' 
          : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        role: isPreset ? 'Administrator' : 'General User',
        bio: '这家伙很懒，什么也没有留下。',
        lastLogin: new Date().toLocaleString('zh-CN', { hour12: false })
      };

      if (rememberMe) {
        localStorage.setItem('saved_user_session', JSON.stringify(loggedUser));
      } else {
        sessionStorage.setItem('saved_user_session', JSON.stringify(loggedUser));
      }

      onLoginSuccess(loggedUser);
    }, 1200);
  };

  const fillDemoCredentials = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      setEmail('admin@example.com');
      setPassword('admin123');
    } else {
      setEmail('demo.user@example.com');
      setPassword('password123');
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center p-4">
      {/* Container Card */}
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-xl transition-all duration-300 hover:shadow-2xl">
        {/* Banner with Accent Gradient */}
        <div className="relative bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-6 py-8 text-center text-white">
          <div className="absolute right-3 top-3 animate-pulse">
            <Sparkles className="h-5 w-5 text-cyan-200" />
          </div>
          <h2 className="font-sans text-2xl font-bold tracking-tight">欢迎回来</h2>
          <p className="mt-2 text-sm text-sky-100 font-sans">
            输入您的邮箱和密码，开始管理您的多功能表单
          </p>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8">
          {error && (
            <div className="mb-6 flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-700 border border-red-100 text-sm animate-shake">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <p className="font-sans font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label htmlFor="email-input" className="block text-sm font-semibold text-gray-700 font-sans mb-1.5">
                电子邮箱
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Mail className="h-5 w-5" />
                </span>
                <input
                  id="email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="block w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password-input" className="block text-sm font-semibold text-gray-700 font-sans">
                  安全密码
                </label>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Lock className="h-5 w-5" />
                </span>
                <input
                  id="password-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="输入您的安全密码"
                  className="block w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-10 text-sm text-gray-900 transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me Toggle */}
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:outline-none"
              />
              <label htmlFor="remember-me" className="ml-2 block text-xs md:text-sm text-gray-600 select-none font-sans">
                保持登录状态 (保存于本地存储)
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="relative flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all duration-150 hover:bg-blue-700 hover:shadow-cyan-100 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-75"
            >
              {loading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  <span>立即安全登录</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Credentials */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400 font-sans font-medium uppercase tracking-wider mb-3">
              快捷测试账号
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => fillDemoCredentials('admin')}
                className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-gray-50/50 p-2 text-xs transition-all hover:bg-blue-50 hover:border-blue-200 cursor-pointer"
              >
                <span className="font-semibold text-gray-700 font-sans">超级管理员</span>
                <span className="text-[10px] text-gray-400 mt-0.5">admin@example.com</span>
              </button>
              <button
                onClick={() => fillDemoCredentials('user')}
                className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-gray-50/50 p-2 text-xs transition-all hover:bg-blue-50 hover:border-blue-200 cursor-pointer"
              >
                <span className="font-semibold text-gray-700 font-sans">普通测试账户</span>
                <span className="text-[10px] text-gray-400 mt-0.5">demo.user@example.com</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
