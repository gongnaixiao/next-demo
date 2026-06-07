import React, { useState } from 'react';
import { User, ProfileFormState, FormSubmission } from '../types';
import { UserCircle, Mail, Globe, Calendar, RefreshCw, Upload, FileText, Trash2, CheckCircle } from 'lucide-react';

interface ProfileFormProps {
  currentUser: User;
  onUserUpdate: (updatedUser: User) => void;
  onNewSubmission: (submission: FormSubmission) => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
];

export default function ProfileForm({ currentUser, onUserUpdate, onNewSubmission }: ProfileFormProps) {
  const [form, setForm] = useState<ProfileFormState>({
    username: currentUser.username,
    email: currentUser.email,
    bio: currentUser.bio,
    avatar: currentUser.avatar,
    gender: 'other',
    birthdate: '1995-08-16',
    website: 'https://ais.example.com/' + currentUser.username.toLowerCase(),
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProfileFormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string; type: string } | null>(null);

  // Field change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ProfileFormState]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Avatar select
  const selectAvatar = (url: string) => {
    setForm((prev) => ({ ...prev, avatar: url }));
  };

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const sizeKB = (file.size / 1024).toFixed(1);
      setUploadedFile({
        name: file.name,
        size: `${sizeKB} KB`,
        type: file.type || 'application/octet-stream',
      });
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeKB = (file.size / 1024).toFixed(1);
      setUploadedFile({
        name: file.name,
        size: `${sizeKB} KB`,
        type: file.type || 'application/octet-stream',
      });
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
  };

  // Submit profile
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof ProfileFormState, string>> = {};

    // Checks
    if (!form.username.trim() || form.username.trim().length < 2) {
      newErrors.username = '用户名长度不能太短 (至少2字)';
    }
    if (!form.email || !form.email.includes('@')) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    if (form.website && !form.website.startsWith('http://') && !form.website.startsWith('https://')) {
      newErrors.website = '网址需要以 http:// 或 https:// 开头';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Speak error state silently or focus
      return;
    }

    setIsSubmitting(true);
    setSuccess(false);

    // Simulated save delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);

      const updatedUser: User = {
        ...currentUser,
        username: form.username,
        email: form.email,
        avatar: form.avatar,
        bio: form.bio,
      };

      // Notify parent of updated user state (updates layout state header immediately)
      onUserUpdate(updatedUser);

      // Create a trackable submission action
      const submission: FormSubmission = {
        id: 'sub_' + Date.now(),
        type: 'profile',
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
        status: 'success',
        data: {
          ...form,
          attachedFiles: uploadedFile ? [uploadedFile.name] : [],
        },
      };

      onNewSubmission(submission);

      // Flash success message
      setTimeout(() => {
        setSuccess(false);
      }, 4000);
    }, 1000);
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white border border-gray-100 p-6 shadow-sm transition-all md:p-8">
      {/* Header section */}
      <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-5">
        <div>
          <h3 className="font-sans text-xl font-bold text-gray-900">个人资料设置</h3>
          <p className="mt-1 text-sm text-gray-400">管理公开显示或在个人主页分享的基础社交参数</p>
        </div>
        <span className="hidden select-none rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 sm:inline-block font-sans">
          ID: {currentUser.role}
        </span>
      </div>

      {/* Success Notice banner */}
      {success && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-800 border border-emerald-100 shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-sans font-bold text-sm">修改已成功保存</p>
              <p className="text-xs text-emerald-600 mt-0.5">新的名称、头像及附加设置已同步并存入浏览器缓存</p>
            </div>
          </div>
        </div>
      )}

      {/* Main form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Dynamic Avatar picker */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-gray-700 font-sans">选定个人形象徽标</label>
          <div className="flex flex-wrap items-center gap-4">
            <img
              src={form.avatar}
              alt="Current Avatar"
              className="h-16 w-16 rounded-full border-2 border-blue-500 object-cover p-0.5 ring-4 ring-blue-50 shadow-md"
              referrerPolicy="no-referrer"
            />
            <div className="flex items-center gap-2">
              {PRESET_AVATARS.map((avatarUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectAvatar(avatarUrl)}
                  className={`relative h-11 w-11 overflow-hidden rounded-full border transition-all hover:scale-105 active:scale-95 ${
                    form.avatar === avatarUrl 
                      ? 'border-blue-600 ring-2 ring-blue-200' 
                      : 'border-gray-200'
                  }`}
                >
                  <img src={avatarUrl} alt={`Avatar option ${idx + 1}`} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  {form.avatar === avatarUrl && (
                    <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-blue-600" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Basic Fields Layer */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Username */}
          <div>
            <label htmlFor="username-profile" className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
              用户名 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <UserCircle className="h-4.5 w-4.5" />
              </span>
              <input
                id="username-profile"
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                className={`block w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm transition-colors focus:outline-none ${
                  errors.username 
                    ? 'border-red-300 bg-red-50/20 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                    : 'border-gray-200 bg-gray-50/50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                }`}
                required
              />
            </div>
            {errors.username && <p className="mt-1.5 text-xs text-red-600 font-sans">{errors.username}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email-profile" className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
              联络邮箱 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <input
                id="email-profile"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`block w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm transition-colors focus:outline-none ${
                  errors.email 
                    ? 'border-red-300 bg-red-50/20 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                    : 'border-gray-200 bg-gray-50/50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                }`}
                required
              />
            </div>
            {errors.email && <p className="mt-1.5 text-xs text-red-600 font-sans">{errors.email}</p>}
          </div>

          {/* Website */}
          <div>
            <label htmlFor="website-profile" className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
              个人主页 / 网站链接
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Globe className="h-4.5 w-4.5" />
              </span>
              <input
                id="website-profile"
                type="url"
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="https://example.com"
                className={`block w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm transition-colors focus:outline-none ${
                  errors.website 
                    ? 'border-red-300 bg-red-50/20 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                    : 'border-gray-200 bg-gray-50/50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                }`}
              />
            </div>
            {errors.website && <p className="mt-1.5 text-xs text-red-600 font-sans">{errors.website}</p>}
          </div>

          {/* Birthdate */}
          <div>
            <label htmlFor="birthdate-profile" className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
              生日
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Calendar className="h-4.5 w-4.5" />
              </span>
              <input
                id="birthdate-profile"
                type="date"
                name="birthdate"
                value={form.birthdate}
                onChange={handleChange}
                className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 py-2.5 pl-9 pr-3 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label htmlFor="gender-profile" className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
              生理性别
            </label>
            <select
              id="gender-profile"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="male">男性 (Male)</option>
              <option value="female">女性 (Female)</option>
              <option value="other">多元性向 (Non-binary / Other)</option>
              <option value="prefer-not-to-say">不愿透露 (Prefer not to say)</option>
            </select>
          </div>
        </div>

        {/* Bio Text Area */}
        <div>
          <label htmlFor="bio-profile" className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
            个性签名 / 多行描述
          </label>
          <textarea
            id="bio-profile"
            name="bio"
            rows={3}
            value={form.bio}
            onChange={handleChange}
            placeholder="浅浅描述一下您自己吧..."
            className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <p className="mt-1 text-right text-xs text-gray-400 font-mono">
            {form.bio.length} 字
          </p>
        </div>

        {/* File Upload Section: Drag and Drop & Click manual selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 font-sans mb-1.5">
            附加附件 (支持工作照、认证文书 pdf/png)
          </label>
          
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-all ${
              dragActive 
                ? 'border-blue-500 bg-blue-50/30 ring-2 ring-blue-100' 
                : 'border-gray-200 bg-gray-50/20 hover:border-blue-400 hover:bg-gray-50/50'
            }`}
          >
            <input
              type="file"
              id="file-upload-input"
              multiple={false}
              onChange={handleFileInput}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            
            <Upload className="h-8 w-8 text-gray-400 mb-2" />
            <p className="text-sm font-semibold text-gray-700 font-sans">
              把文件拽拖到此区域 或 <span className="text-blue-600 hover:underline">点击这里上传</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">支持 PNG, JPG, PDF (不超过 10MB)</p>
          </div>

          {/* Render uploaded list file details */}
          {uploadedFile && (
            <div className="mt-4 flex items-center justify-between rounded-lg bg-gray-50 p-3 border border-gray-150 animate-fade-in">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-blue-500 shrink-0" />
                <div className="text-left">
                  <p className="text-xs md:text-sm font-medium text-gray-700 truncate max-w-[200px] sm:max-w-xs">{uploadedFile.name}</p>
                  <p className="text-[10px] md:text-xs text-gray-400 font-mono">{uploadedFile.size} · {uploadedFile.type}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={removeFile}
                className="rounded p-1 text-gray-400 hover:bg-gray-250 hover:text-red-500 transition-colors"
                title="删除附件"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={() => {
              setForm({
                username: currentUser.username,
                email: currentUser.email,
                bio: currentUser.bio,
                avatar: currentUser.avatar,
                gender: 'other',
                birthdate: '1995-08-16',
                website: 'https://ais.example.com/' + currentUser.username.toLowerCase(),
              });
              setUploadedFile(null);
            }}
            className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-50 cursor-pointer"
          >
            重置更改
          </button>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-100 transition-all hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-75 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>正在保存数据...</span>
              </>
            ) : (
              <span>保存更新资料</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
