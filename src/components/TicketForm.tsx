import React, { useState } from 'react';
import { TicketFormState, FormSubmission } from '../types';
import { HelpCircle, Star, Sparkles, Send, RefreshCw, Layers, ThumbsUp, Paperclip, CheckCircle } from 'lucide-react';

interface TicketFormProps {
  onNewSubmission: (submission: FormSubmission) => void;
}

const CATEGORY_MAP = {
  bug: { label: '缺陷漏洞 (Bug)', color: 'bg-red-50 text-red-700 border-red-100' },
  feature: { label: '新能提案 (Feature)', color: 'bg-blue-50 text-blue-700 border-blue-100' },
  billing: { label: '账单事宜 (Billing)', color: 'bg-amber-50 text-amber-700 border-amber-100' },
  question: { label: '使用咨询 (Question)', color: 'bg-indigo-50 text-indigo-700 border-indigo-100' }
};

const PRIORITY_MAP = {
  low: { label: '低优先', color: 'bg-gray-100 text-gray-700' },
  medium: { label: '标准优先', color: 'bg-sky-100 text-sky-800' },
  high: { label: '高优先', color: 'bg-orange-100 text-orange-850' },
  urgent: { label: '紧急加急', color: 'bg-rose-100 text-rose-800' }
};

const RATING_LABELS = ['无评价', '不满意', '勉强尚可', '较为满意', '非常期待', '极度赞赏'];

export default function TicketForm({ onNewSubmission }: TicketFormProps) {
  const [form, setForm] = useState<TicketFormState>({
    title: '',
    category: 'question',
    priority: 'medium',
    description: '',
    ratingValue: 5,
    agreeToTerms: true,
    attachments: []
  });

  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, agreeToTerms: e.target.checked }));
  };

  const handlePrioritySelect = (priority: TicketFormState['priority']) => {
    setForm((prev) => ({ ...prev, priority }));
  };

  const handleRatingSubmit = (rating: number) => {
    setForm((prev) => ({ ...prev, ratingValue: rating }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!form.title.trim()) {
      setValidationError('请填写工单的摘要主题');
      return;
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      setValidationError('请填写内容说明 (长度至少 10 字)');
      return;
    }
    if (!form.agreeToTerms) {
      setValidationError('您必须同意数据隐私以及问题提交通知条款');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);

      const submission: FormSubmission = {
        id: 'sub_' + Date.now(),
        type: 'ticket',
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
        status: 'pending',
        data: form
      };

      onNewSubmission(submission);

      // Clean inputs
      setForm({
        title: '',
        category: 'question',
        priority: 'medium',
        description: '',
        ratingValue: 5,
        agreeToTerms: true,
        attachments: []
      });

      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Form Input Side */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-7 md:p-8">
        <div className="mb-6 border-b border-gray-100 pb-5 text-left">
          <h3 className="font-sans text-xl font-bold text-gray-900">故障申报与工单支持</h3>
          <p className="mt-1 text-sm text-gray-400">提出针对性修复建议或请求系统产品团队人工干预</p>
        </div>

        {validationError && (
          <div className="mb-5 rounded-xl border border-rose-100 bg-rose-50 p-4 text-xs font-semibold text-rose-800 text-left">
            {validationError}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-left text-emerald-800 animate-fade-in">
            <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
            <div>
              <p className="font-sans text-sm font-bold">工单创建完毕</p>
              <p className="text-xs text-emerald-600 mt-1">支持人员将在 2 小时审查后进行即刻回应，并发送短信/邮件邮件。你可检查底部的交互递交历史记录了解进度。</p>
            </div>
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-5">
          {/* Form items */}
          <div>
            <label htmlFor="title-ticket" className="block text-sm font-medium text-gray-700 font-sans mb-1.5 text-left">
              工单简短主题摘要 <span className="text-red-500">*</span>
            </label>
            <input
              id="title-ticket"
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="列如：账户密码重设失效、后台页面无法加载等"
              className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-2.5 text-sm transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Category Option */}
            <div>
              <label htmlFor="category-ticket" className="block text-sm font-medium text-gray-700 font-sans mb-1.5 text-left">
                故障事务类别分类
              </label>
              <select
                id="category-ticket"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-2.5 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="question">使用咨询 (Question)</option>
                <option value="bug">故障缺陷 (Bug Report)</option>
                <option value="feature">性能提议 (Feature Suggestion)</option>
                <option value="billing">结算账单 (Billing Issues)</option>
              </select>
            </div>

            {/* Urgency Priority Option */}
            <div>
              <label className="block text-sm font-medium text-gray-700 font-sans mb-1.5 text-left">
                问题紧急优先级别
              </label>
              <div className="grid grid-cols-4 gap-1.5 rounded-lg border border-gray-200 bg-gray-50/50 p-1">
                {(['low', 'medium', 'high', 'urgent'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handlePrioritySelect(lvl)}
                    className={`rounded py-1 text-[10px] md:text-xs font-semibold uppercase tracking-tight transition-all select-none cursor-pointer ${
                      form.priority === lvl
                        ? 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {lvl === 'low' ? '低' : lvl === 'medium' ? '普' : lvl === 'high' ? '高' : '急'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Description Block */}
          <div>
            <label htmlFor="description-ticket" className="block text-sm font-medium text-gray-700 font-sans mb-1.5 text-left">
              详细事实描述说明 <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description-ticket"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder="请具体补充您操作的特定步骤，以便我们重现或纠正故障..."
              className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 p-3 text-sm transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          {/* Star satisfaction score */}
          <div className="space-y-2 rounded-xl border border-gray-100 bg-gray-50/30 p-4">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans text-left">
                您对此诊断申报流程与界面评分
              </label>
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full font-sans">
                {RATING_LABELS[hoverRating ?? form.ratingValue]}
              </span>
            </div>
            
            <div className="flex items-center gap-2 pt-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  onClick={() => handleRatingSubmit(star)}
                  className="rounded p-0.5 transition-transform hover:scale-115 active:scale-95 focus:outline-none cursor-pointer"
                >
                  <Star
                    className={`h-7 w-7 transition-colors duration-150 ${
                      star <= (hoverRating ?? form.ratingValue)
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-gray-250 hover:text-amber-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Terms condition Check */}
          <div className="flex items-start">
            <div className="flex h-5 items-center">
              <input
                id="terms"
                name="agreeToTerms"
                type="checkbox"
                checked={form.agreeToTerms}
                onChange={handleCheckbox}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
            </div>
            <div className="ml-3 text-left">
              <label htmlFor="terms" className="text-xs text-gray-500 select-none font-sans">
                我了解并同意团队在解决问题时收集必要的操作系统指纹和日志数据。
              </label>
            </div>
          </div>

          {/* Senders button */}
          <div className="flex justify-end pt-2 border-t border-gray-100">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-blue-700 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-75 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>正在提交排队...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>提交工单</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Live Physical Card Side */}
      <div className="flex flex-col gap-5 lg:col-span-5">
        <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-indigo-500" />
            <h4 className="font-sans text-sm font-bold text-gray-700">实时工单状态预览</h4>
          </div>
          <p className="text-xs text-gray-400 mb-6 leading-relaxed">
            下方卡片将随着您的输入实时同步渲染，形成一份最终交付的系统级工单摘要单证。
          </p>

          {/* Render real template badge */}
          <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all hover:shadow-xl">
            {/* Top header border indicator */}
            <div className={`h-2 ${
              form.priority === 'urgent' ? 'bg-rose-500' :
              form.priority === 'high' ? 'bg-orange-500' :
              form.priority === 'medium' ? 'bg-sky-500' : 'bg-gray-400'
            }`} />

            <div className="p-5 space-y-4">
              {/* Grid 1 tabs */}
              <div className="flex items-center justify-between">
                <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                  CATEGORY_MAP[form.category].color
                }`}>
                  {CATEGORY_MAP[form.category].label}
                </span>

                <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  PRIORITY_MAP[form.priority].color
                }`}>
                  {PRIORITY_MAP[form.priority].label}
                </span>
              </div>

              {/* Title representation */}
              <div className="space-y-1">
                <h5 className="font-sans text-sm font-bold text-gray-800 break-words min-h-[20px]">
                  {form.title ? form.title : <span className="text-gray-300 italic">未命名主题</span>}
                </h5>
                <p className="text-[10px] font-mono text-gray-400">UUID: TICKET-{Date.now().toString().slice(-6)}</p>
              </div>

              {/* Description body */}
              <div className="rounded-lg bg-gray-50 p-3 min-h-[90px] border border-gray-100">
                <p className="text-xs text-gray-600 line-clamp-4 whitespace-normal break-words leading-relaxed">
                  {form.description ? form.description : <span className="text-gray-300 italic">此处显示具体的说明事实内容描述...</span>}
                </p>
              </div>

              {/* Feedback Rating footer */}
              <div className="flex items-center justify-between border-t border-gray-150 pt-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3 w-3 ${
                        star <= form.ratingValue ? 'fill-amber-400 text-amber-500' : 'text-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-mono text-gray-400">状态编码</p>
                  <p className="text-[10px] font-semibold text-emerald-600">待调度排队中 (QUEUED)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bonus helper checklist info */}
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-5 text-left">
          <HelpCircle className="h-6 w-6 text-indigo-500 mb-2" />
          <h5 className="font-sans text-xs font-bold text-indigo-850">常见问题 (FAQ)</h5>
          <ul className="mt-2 space-y-1.5 text-[11px] text-indigo-700 leading-relaxed list-disc list-inside">
            <li>提交工单后，团队大概多长时间会联系我？</li>
            <li>通常在 2 小时内响应紧急和高优先级工单。</li>
            <li>如何撤销刚刚误报的信息工单？</li>
            <li>可在底部提交历史记录找到本条订单点击“撤回”或“解决”。</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
