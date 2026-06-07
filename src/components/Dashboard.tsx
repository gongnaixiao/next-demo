import React, { useState, useEffect } from 'react';
import { User, FormSubmission } from '../types';
import ProfileForm from './ProfileForm';
import SettingsForm from './SettingsForm';
import TicketForm from './TicketForm';
import { 
  UserCircle, Settings, HelpCircle, LogOut, LayoutDashboard, 
  History, Clock, CheckCircle2, ChevronRight, RefreshCcw, BellRing, Eye, Trash2
} from 'lucide-react';

interface DashboardProps {
  currentUser: User;
  onLogout: () => void;
  onUserUpdate: (user: User) => void;
}

export default function Dashboard({ currentUser, onLogout, onUserUpdate }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'ticket'>('profile');
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [selectedSubDetail, setSelectedSubDetail] = useState<FormSubmission | null>(null);

  // Load submissions from localStorage on mount
  useEffect(() => {
    const cached = localStorage.getItem('user_form_submissions');
    if (cached) {
      try {
        setSubmissions(JSON.parse(cached));
      } catch (err) {
        console.error('Error loading submissions', err);
      }
    } else {
      // Seed initial dummy activity for fidelity
      const initialSeed: FormSubmission[] = [
        {
          id: 'seed_1',
          type: 'settings',
          timestamp: new Date(Date.now() - 3600000).toLocaleTimeString('zh-CN', { hour12: false }),
          status: 'success',
          data: { themeMode: 'light', language: 'zh_CN', emailNotifications: true }
        },
        {
          id: 'seed_2',
          type: 'profile',
          timestamp: new Date(Date.now() - 7200000).toLocaleTimeString('zh-CN', { hour12: false }),
          status: 'success',
          data: { username: currentUser.username, email: currentUser.email, bio: currentUser.bio }
        }
      ];
      setSubmissions(initialSeed);
      localStorage.setItem('user_form_submissions', JSON.stringify(initialSeed));
    }
  }, [currentUser]);

  // Handle addition of a new submission record
  const handleNewSubmission = (newSub: FormSubmission) => {
    setSubmissions((prev) => {
      const updated = [newSub, ...prev];
      localStorage.setItem('user_form_submissions', JSON.stringify(updated));
      return updated;
    });
  };

  // Withdraw / Delete a submission
  const handleCancelSubmission = (id: string) => {
    setSubmissions((prev) => {
      const filtered = prev.filter((sub) => sub.id !== id);
      localStorage.setItem('user_form_submissions', JSON.stringify(filtered));
      return filtered;
    });
    if (selectedSubDetail?.id === id) {
      setSelectedSubDetail(null);
    }
  };

  // Clear all submission logs
  const handleClearAllLogs = () => {
    const confirmClear = window.confirm('您确定要清空本地所有的表单递交和安全日志吗？此项无法撤销');
    if (confirmClear) {
      setSubmissions([]);
      localStorage.removeItem('user_form_submissions');
      setSelectedSubDetail(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Top Header Panel */}
      <header className="sticky top-0 z-40 bg-white/90 border-b border-gray-150 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left Brand */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <div className="text-left">
                <h1 className="font-sans text-base font-bold text-gray-900 leading-none">AISTUDIO 智能管理柜</h1>
                <p className="text-[10px] font-mono text-gray-400 mt-1">BUILD v4.1 · TAILWIND PORTAL</p>
              </div>
            </div>

            {/* Right User Bar */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col text-right">
                <span className="font-sans text-sm font-bold text-gray-800">{currentUser.username}</span>
                <span className="text-[10px] font-mono text-gray-400 font-semibold">{currentUser.role}</span>
              </div>
              <div className="relative">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="h-9 w-9 rounded-full object-cover border border-gray-200 ring-2 ring-gray-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Logout mechanism */}
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-600 transition-colors hover:bg-red-50 hover:border-red-200 hover:text-red-700 cursor-pointer"
                title="退出账户安全登录"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">安全登出</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Upper Navigation Tabs Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-gray-150 pb-4">
          <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
            {/* Profile Tab */}
            <button
              onClick={() => { setActiveTab('profile'); setSelectedSubDetail(null); }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs md:text-sm font-semibold transition-all select-none cursor-pointer ${
                activeTab === 'profile' 
                  ? 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <UserCircle className="h-4 w-4" />
              <span>个人档案</span>
            </button>

            {/* Settings Tab */}
            <button
              onClick={() => { setActiveTab('settings'); setSelectedSubDetail(null); }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs md:text-sm font-semibold transition-all select-none cursor-pointer ${
                activeTab === 'settings' 
                  ? 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Settings className="h-4 w-4" />
              <span>偏好设置</span>
            </button>

            {/* Ticket Tab */}
            <button
              onClick={() => { setActiveTab('ticket'); setSelectedSubDetail(null); }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs md:text-sm font-semibold transition-all select-none cursor-pointer ${
                activeTab === 'ticket' 
                  ? 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span>工单排障</span>
            </button>
          </div>

          <div className="text-xs text-gray-400 font-mono">
            最后联络时间: {currentUser.lastLogin}
          </div>
        </div>

        {/* Tab content section */}
        <div className="mb-12">
          {activeTab === 'profile' && (
            <ProfileForm 
              currentUser={currentUser} 
              onUserUpdate={onUserUpdate} 
              onNewSubmission={handleNewSubmission} 
            />
          )}
          {activeTab === 'settings' && (
            <SettingsForm onNewSubmission={handleNewSubmission} />
          )}
          {activeTab === 'ticket' && (
            <TicketForm onNewSubmission={handleNewSubmission} />
          )}
        </div>

        {/* Dynamic Activity Feed & Submission Records Dashboard */}
        <section className="border-t border-gray-150 pt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            
            {/* Logs List Pane (Col-Span-7) */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:col-span-7 text-left">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5 text-gray-500" />
                  <h4 className="font-sans text-sm font-bold text-gray-900">活跃历史提交通道与安全日记</h4>
                </div>
                {submissions.length > 0 && (
                  <button
                    onClick={handleClearAllLogs}
                    className="flex items-center gap-1 text-[11px] font-bold text-gray-400 hover:text-red-500 transition-colors select-none cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>全部清空</span>
                  </button>
                )}
              </div>

              {submissions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center text-gray-400">
                  <Clock className="h-8 w-8 mb-2 stroke-1.5" />
                  <p className="text-xs font-sans">暂无表单提交行为记录</p>
                  <p className="text-[10px] mt-1">上方提交“个人信息”、“环境设置”或“故障工单”，即可在此获得动态监测同步</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                  {submissions.map((sub) => (
                    <div 
                      key={sub.id}
                      onClick={() => setSelectedSubDetail(sub)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border border-gray-100 transition-all hover:bg-gray-50 cursor-pointer ${
                        selectedSubDetail?.id === sub.id ? 'bg-indigo-50/20 border-indigo-200 ring-1 ring-indigo-50' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          sub.type === 'profile' ? 'bg-blue-50 text-blue-600' :
                          sub.type === 'settings' ? 'bg-indigo-50 text-indigo-600' :
                          'bg-amber-50 text-amber-600'
                        }`}>
                          {sub.type === 'profile' ? <UserCircle className="h-4.5 w-4.5" /> :
                           sub.type === 'settings' ? <Settings className="h-4.5 w-4.5" /> :
                           <HelpCircle className="h-4.5 w-4.5" />}
                        </div>
                        <div>
                          <p className="text-xs md:text-sm font-bold text-gray-800 font-sans leading-none">
                            {sub.type === 'profile' ? '修改个人资料参数' :
                             sub.type === 'settings' ? '更替控制台偏好设定' :
                             `创建排障工单 [${sub.data.title || '无摘要'}]`}
                          </p>
                          <span className="text-[10px] font-mono text-gray-400 block mt-1.5">
                            时间戳记: {sub.timestamp} · ID: {sub.id.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3.5 pl-2">
                        {/* Status badge */}
                        <span className={`rounded-xl px-2.5 py-0.5 text-[9px] font-bold ${
                          sub.status === 'success' 
                            ? 'bg-emerald-50 text-emerald-700 font-semibold' 
                            : 'bg-amber-50 text-amber-700 font-semibold'
                        }`}>
                          {sub.status === 'success' ? '正常落实' : '待审查排期'}
                        </span>
                        
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Inspector Details Panel (Col-Span-5) */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:col-span-5 text-left">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <Eye className="h-5 w-5 text-gray-500" />
                <h4 className="font-sans text-sm font-bold text-gray-900">数据报文结构监视器</h4>
              </div>

              {!selectedSubDetail ? (
                <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-300 mb-2">
                    <Clock className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-sans">请从左侧行次选择一条提交日志</p>
                  <p className="text-[10px] mt-1 max-w-[200px]">点击以对其包含的 JSON 数据载荷结构进行深度反序列化审查</p>
                </div>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between bg-gray-100/50 p-2.5 rounded-lg border border-gray-100">
                    <span className="text-[10px] font-mono text-gray-500">报文类型: {selectedSubDetail.type.toUpperCase()}</span>
                    <button
                      onClick={() => handleCancelSubmission(selectedSubDetail.id)}
                      className="text-[10px] font-bold text-red-600 hover:underline select-none cursor-pointer"
                    >
                      {selectedSubDetail.status === 'success' ? '删除本条日志' : '撤回此工单事务'}
                    </button>
                  </div>

                  <div className="rounded-xl border border-gray-100 bg-gray-900 p-4 font-mono text-[10px] md:text-xs text-emerald-400 overflow-x-auto shadow-inner max-h-[220px]">
                    <pre>{JSON.stringify(selectedSubDetail.data, null, 2)}</pre>
                  </div>

                  {selectedSubDetail.type === 'ticket' && (
                    <div className="rounded-xl bg-orange-50/50 p-3 border border-orange-100">
                      <p className="text-[11px] font-sans text-orange-850 leading-relaxed">
                        💡 <strong>加急提示:</strong> 这是一个尚未关闭的咨询或排障提案。支持工程师已在系统队列锁定此信息 UUID，正在核查您反馈中提交的主机标识。您的满意度评分是: <strong>{selectedSubDetail.data.ratingValue} 星</strong>。
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
