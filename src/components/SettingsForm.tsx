import React, { useState } from 'react';
import { SettingsFormState, FormSubmission } from '../types';
import { Settings, Bell, Shield, Languages, Save, RefreshCw, Layers, Check } from 'lucide-react';

interface SettingsFormProps {
  onNewSubmission: (submission: FormSubmission) => void;
}

export default function SettingsForm({ onNewSubmission }: SettingsFormProps) {
  const [settings, setSettings] = useState<SettingsFormState>({
    emailNotifications: true,
    smsNotifications: false,
    themeMode: 'light',
    language: 'zh_CN',
    enableMfa: true,
    autoSave: true,
    apiSandboxMode: false
  });

  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleToggle = (name: keyof SettingsFormState) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleSelect = (name: keyof SettingsFormState, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setShowToast(false);

    setTimeout(() => {
      setSaving(false);
      setShowToast(true);

      const submission: FormSubmission = {
        id: 'sub_' + Date.now(),
        type: 'settings',
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
        status: 'success',
        data: settings
      };

      onNewSubmission(submission);

      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    }, 1000);
  };

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl bg-white border border-gray-100 p-6 shadow-sm transition-all md:p-8">
      {/* Title */}
      <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-5">
        <div>
          <h3 className="font-sans text-xl font-bold text-gray-900">系统偏好设置</h3>
          <p className="mt-1 text-sm text-gray-400">配置安全等级、通知频次及控制台基础语言选项</p>
        </div>
        <Settings className="h-6 w-6 text-indigo-500" />
      </div>

      {/* Embedded success toast banner */}
      {showToast && (
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-indigo-50 p-4 text-indigo-800 border border-indigo-100 shadow-sm animate-fade-in text-left">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500 text-white shrink-0">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <p className="font-sans font-bold text-sm">参数偏好保存成功</p>
            <p className="text-xs text-indigo-500 mt-0.5">新的语言和通知规则已写入系统，即刻在所有的终端会话中生效</p>
          </div>
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="space-y-6">
        {/* Section 1: Notifications */}
        <div className="rounded-xl border border-gray-50 bg-gray-50/20 p-5 space-y-4">
          <h4 className="flex items-center gap-2 text-sm font-bold text-gray-800 font-sans border-b border-gray-100 pb-2.5">
            <Bell className="h-4.5 w-4.5 text-blue-500" />
            <span>通知渠道偏好设定</span>
          </h4>
          
          <div className="space-y-3 pt-1">
            {/* Toggle 1: Email */}
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-700">推送邮件通知</p>
                <p className="text-xs text-gray-400 mt-0.5">账户触发操作、安全登录异动或工单报表等实时汇总</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('emailNotifications')}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.emailNotifications ? 'bg-indigo-600' : 'bg-gray-250'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    settings.emailNotifications ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Toggle 2: SMS */}
            <div className="flex items-center justify-between border-t border-gray-100/60 pt-3">
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-700">启用紧急短信通告与 MFA</p>
                <p className="text-xs text-gray-400 mt-0.5">当核心敏感信息、结算明细遭到篡改时紧急闪电发信</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('smsNotifications')}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.smsNotifications ? 'bg-indigo-600' : 'bg-gray-250'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    settings.smsNotifications ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Section 2: Localization Preferences */}
        <div className="rounded-xl border border-gray-50 bg-gray-50/20 p-5 space-y-4">
          <h4 className="flex items-center gap-2 text-sm font-bold text-gray-800 font-sans border-b border-gray-100 pb-2.5">
            <Languages className="h-4.5 w-4.5 text-indigo-500" />
            <span>本地化与显示习惯</span>
          </h4>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="language-settings" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-sans text-left">
                语言/地区选择
              </label>
              <select
                id="language-settings"
                value={settings.language}
                onChange={(e) => handleSelect('language', e.target.value)}
                className="block w-full rounded-xl border border-gray-200 bg-white p-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="zh_CN">简体中文 (Chinese Traditional / Simplified)</option>
                <option value="en_US">English (United States)</option>
                <option value="ja_JP">日本語 (Japan)</option>
                <option value="ko_KR">한국어 (Korean)</option>
              </select>
            </div>

            <div>
              <label htmlFor="themeMode-settings" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-sans text-left">
                主题模式 (CSS / Theme Preset)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['light', 'dark', 'system'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleSelect('themeMode', mode)}
                    className={`rounded-lg border p-2 text-xs font-bold transition-all capitalize select-none cursor-pointer ${
                      settings.themeMode === mode
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 font-bold'
                        : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {mode === 'light' ? '浅色' : mode === 'dark' ? '深色' : '系统'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Identity and Security Sandbox */}
        <div className="rounded-xl border border-gray-50 bg-gray-50/20 p-5 space-y-4">
          <h4 className="flex items-center gap-2 text-sm font-bold text-gray-800 font-sans border-b border-gray-100 pb-2.5">
            <Shield className="h-4.5 w-4.5 text-emerald-500" />
            <span>开发者沙盒与高危安全设定</span>
          </h4>

          <div className="space-y-4 pt-1">
            {/* Toggle 3: MFA on critical */}
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-700">两步验证 (MFA) 确认机制</p>
                <p className="text-xs text-gray-400 mt-0.5">当涉及提现，敏感改密时均需提供二次终端硬件代码</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('enableMfa')}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.enableMfa ? 'bg-indigo-600' : 'bg-gray-250'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    settings.enableMfa ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Toggle 4: Sandbox API simulation mode */}
            <div className="flex items-center justify-between border-t border-gray-100/60 pt-4">
              <div className="text-left flex items-start gap-2.5">
                <Layers className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">启用内部开发者沙盒 API 端点</p>
                  <p className="text-xs text-gray-400 mt-0.5">模拟运行所有向第三方服务发送的网络事件，而不耗扣现实中的账户额度</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('apiSandboxMode')}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.apiSandboxMode ? 'bg-indigo-600' : 'bg-gray-250'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    settings.apiSandboxMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Save button footer */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-150 transition-all hover:bg-indigo-700 disabled:pointer-events-none disabled:opacity-75 cursor-pointer"
          >
            {saving ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>正在部署并重构环境...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>立即部署当前环境</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
