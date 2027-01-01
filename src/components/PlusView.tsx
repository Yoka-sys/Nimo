import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  BellRing,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Crown,
  Eye,
  Heart,
  ImagePlus,
  Loader2,
  Minus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import {ADMIN_EMAIL} from '../lib/firebase';
import {
  fetchAllPaymentRequestsAdmin,
  fetchMyPaymentRequests,
  PAYMENT_ACCOUNTS,
  PLAN_PRICES_ETB,
  reviewPaymentRequestAdmin,
  submitPaymentRequest,
} from '../lib/firestoreSync';
import {AppState, PaymentRequest} from '../types';
import {compressImageFile, getSubscriptionStatus} from '../utils/storage';
import {PipMascot} from './PipMascot';

interface PlusViewProps {
  state: AppState;
  userEmail: string | null;
  onRefreshAccount: () => Promise<void>;
}

const COMPARISON_ROWS = [
  {feature: 'Exam Room (Past Exams & Practice)', free: false, plus: true},
  {feature: 'Unlimited Hearts', free: false, plus: true},
  {feature: 'Personalized Mistake Review', free: false, plus: true},
  {feature: 'Monthly Streak Freezes', free: false, plus: true},
  {feature: 'Ad-Free Deep Focus Mode', free: false, plus: true},
  {feature: 'Grade 9–12 Full Roadmaps', free: true, plus: true},
  {feature: 'Daily Quests & Gold League', free: true, plus: true},
];

export function PlusView({state, userEmail, onRefreshAccount}: PlusViewProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [method, setMethod] = useState<'telebirr' | 'cbe'>('telebirr');
  const [senderName, setSenderName] = useState(state.profile.name);
  const [senderAccount, setSenderAccount] = useState('');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState('');
  const [compressing, setCompressing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [zoomedShot, setZoomedShot] = useState<{url: string; title: string} | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');
  const [submitErr, setSubmitErr] = useState('');

  const [myRequests, setMyRequests] = useState<PaymentRequest[]>([]);
  const [adminRequests, setAdminRequests] = useState<PaymentRequest[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const [reviewingId, setReviewingId] = useState<string | null>(null);

  const isAdmin =
    Boolean(userEmail) && userEmail!.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const subStatus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt);
  const activeAccount = PAYMENT_ACCOUNTS[method];
  const priceEtb = PLAN_PRICES_ETB[billing];

  const loadRequests = async () => {
    if (!state.uid) return;
    if (isAdmin) setLoadingAdmin(true);
    const [mineRes, adminRes] = await Promise.allSettled([
      fetchMyPaymentRequests(state.uid),
      isAdmin ? fetchAllPaymentRequestsAdmin() : Promise.resolve([]),
    ]);
    if (mineRes.status === 'fulfilled') {
      setMyRequests(mineRes.value);
    }
    if (isAdmin && adminRes.status === 'fulfilled') {
      setAdminRequests(adminRes.value);
    }
    if (isAdmin) setLoadingAdmin(false);
  };

  useEffect(() => {
    void loadRequests();
  }, [state.uid, isAdmin]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Fallback no-op
    }
  };

  const processScreenshotFile = async (file: File | undefined) => {
    if (!file) return;
    setSubmitErr('');
    if (!file.type.startsWith('image/')) {
      setSubmitErr('Please upload an image screenshot (JPG, PNG, or WebP).');
      return;
    }
    setCompressing(true);
    try {
      // Compress progressively so every payment screenshot safely fits under Firestore limits
      let dataUrl = await compressImageFile(file, 900, 1400, 0.68);
      if (dataUrl.length > 320000) {
        dataUrl = await compressImageFile(file, 720, 1120, 0.56);
      }
      if (dataUrl.length > 360000) {
        dataUrl = await compressImageFile(file, 560, 900, 0.48);
      }
      if (dataUrl.length > 390000) {
        setSubmitErr('That screenshot is still too large. Please crop it slightly and upload again.');
        return;
      }
      setScreenshotDataUrl(dataUrl);
      setScreenshotName(file.name);
    } catch {
      setSubmitErr('Could not read that screenshot. Please try another image.');
    } finally {
      setCompressing(false);
    }
  };

  const pendingRequest = myRequests.find((r) => r.status === 'pending') ?? null;

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitErr('');
    setSubmitMsg('');

    if (!state.uid) {
      setSubmitErr('Please sign in first to submit a payment verification request.');
      return;
    }
    if (pendingRequest) {
      setSubmitErr(
        'Your previous payment is still being verified. Please wait until it is approved or rejected before sending another.',
      );
      return;
    }

    const nameWords = senderName.trim().split(/\s+/).filter(Boolean);
    if (nameWords.length < 2 || senderName.trim().length < 5) {
      setSubmitErr('Please enter the sender’s full name (first and last name).');
      return;
    }

    const cleanDigits = senderAccount.trim().replace(/[\s-]/g, '');
    if (method === 'telebirr') {
      if (!/^(\+?251|0)(9|7)\d{8}$/.test(cleanDigits)) {
        setSubmitErr('Please enter a valid Ethiopian Telebirr phone number (e.g. 0912345678 or 0712345678).');
        return;
      }
    } else if (!/^\d{10,16}$/.test(cleanDigits)) {
      setSubmitErr('Please enter a valid CBE account number (10–16 digits, e.g. 1000xxxxxxxxx).');
      return;
    }

    if (!screenshotDataUrl) {
      setSubmitErr('Please upload a clear screenshot of your Telebirr or CBE payment confirmation.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitPaymentRequest(state.uid, state, {
        plan: billing,
        method,
        senderName: senderName.trim(),
        senderAccount: cleanDigits,
        screenshotDataUrl,
      });
      setMyRequests((prev) => [created, ...prev]);
      if (isAdmin) {
        setAdminRequests((prev) => [created, ...prev]);
      }
      setScreenshotDataUrl(null);
      setScreenshotName('');
      setSubmitMsg(
        'Payment screenshot submitted! This form is now locked until Yonas Asmamaw approves or rejects your payment.',
      );
    } catch (err) {
      setSubmitErr(
        err instanceof Error
          ? err.message
          : 'Could not submit payment screenshot. Please check your connection and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminDecision = async (
    req: PaymentRequest,
    decision: 'approved' | 'rejected',
  ) => {
    setReviewingId(req.requestId);
    const note =
      decision === 'approved'
        ? `Verified ${req.method.toUpperCase()} payment screenshot (${req.amountEtb} ETB)`
        : 'Payment screenshot could not be verified. Please upload a clearer screenshot showing the amount and date.';
    try {
      await reviewPaymentRequestAdmin(req, decision, note);
      setAdminRequests((prev) =>
        prev.map((item) =>
          item.requestId === req.requestId
            ? {...item, status: decision, reviewNote: note}
            : item,
        ),
      );
      setMyRequests((prev) =>
        prev.map((item) =>
          item.requestId === req.requestId
            ? {...item, status: decision, reviewNote: note}
            : item,
        ),
      );
      if (req.userId === state.uid) {
        await onRefreshAccount();
      }
    } finally {
      setReviewingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-12">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-[#6B4BFF] via-[#7B5CFF] to-[#987EFF] text-white p-6 sm:p-9 shadow-[0_8px_0_#5335C9] flex flex-col md:flex-row items-center gap-6 md:gap-10">
        <PipMascot mood="crown" size={156} className="shrink-0" />
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFE14D] tracking-wide mb-1.5">
            <Crown className="w-4 h-4 fill-[#FFE14D]" />
            <span>NIMO PLUS</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight">
            {subStatus.active
              ? 'Your Nimo Plus is active!'
              : 'Pay with Telebirr or CBE.'}
          </h1>
          <p className="text-sm sm:text-base font-semibold text-white/90 mt-2.5 max-w-lg leading-relaxed">
            {subStatus.active
              ? `Plan: ${state.plusPlan === 'annual' ? 'Annual' : 'Monthly'} · Expires ${subStatus.formattedExpiry} (${subStatus.daysRemaining} days remaining).`
              : 'Unlock the exclusive Exam Room (past exams & timed practice), unlimited hearts, mistake review, and streak freezes. Transfer via Telebirr or CBE to activate.'}
          </p>
        </div>
      </div>

      {/* Renewal Reminder Card */}
      {(subStatus.expiringSoon || subStatus.expired) && (
        <div className="mt-6 rounded-2xl border-2 border-[#FFC800] bg-[#FFFBEB] dark:bg-[#3A2E10] p-4 flex items-center gap-3.5">
          <BellRing className="w-6 h-6 text-[#D97706] dark:text-[#FFC800] shrink-0" />
          <div className="text-sm font-bold text-[#7C4A03] dark:text-[#FFE082]">
            {subStatus.expired
              ? 'Your Nimo Plus subscription expired. Submit a renewal transfer below to reactivate unlimited hearts.'
              : `Reminder: Your ${state.plusPlan} Nimo Plus plan ends in ${subStatus.daysRemaining} days (${subStatus.formattedExpiry}). Renew early so your learning streak stays protected!`}
          </div>
        </div>
      )}

      {/* Perks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-7">
        {[
          {
            icon: Heart,
            color: 'text-[#FF4B4B] bg-[#FFDFE0] dark:bg-[#FF4B4B]/20',
            title: 'Unlimited Hearts',
            detail: 'Never pause after a tricky question.',
          },
          {
            icon: RotateCcw,
            color: 'text-[#1899D6] bg-[#DDF4FF] dark:bg-[#1CB0F6]/20',
            title: 'Mistake Review',
            detail: 'Auto-saved deck of missed questions.',
          },
          {
            icon: ShieldCheck,
            color: 'text-[#46A302] bg-[#D7FFB8] dark:bg-[#58CC02]/20',
            title: 'Streak Freezes',
            detail: 'Protect your flame on exam weeks.',
          },
          {
            icon: Sparkles,
            color: 'text-[#5E3FE0] bg-[#EFEAFF] dark:bg-[#7B5CFF]/25',
            title: 'Exam Room',
            detail: 'Past exams & timed practice papers.',
          },
        ].map((perk) => {
          const Icon = perk.icon;
          return (
            <div
              key={perk.title}
              className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-4"
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${perk.color}`}
              >
                <Icon className="w-5 h-5" />
              </span>
              <h2 className="font-display font-bold text-base text-[#3C3C3C] dark:text-white">
                {perk.title}
              </h2>
              <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1">
                {perk.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Plan Selection & Telebirr / CBE Checkout */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Step 1: Plan & Account Details */}
        <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5 sm:p-6">
          <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white mb-4">
            1. Choose Plan & Send Payment
          </h2>

          {/* Monthly vs Annual */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-colors ${
                billing === 'monthly'
                  ? 'border-[#7B5CFF] bg-[#EFEAFF] dark:bg-[#7B5CFF]/25'
                  : 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#131F24]'
              }`}
            >
              <div className="text-xs font-extrabold text-[#5E3FE0] dark:text-[#B6A4FF]">
                Monthly (30 days)
              </div>
              <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums mt-0.5">
                199 ETB
              </div>
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`p-3.5 rounded-2xl border-2 text-left cursor-pointer transition-colors ${
                billing === 'annual'
                  ? 'border-[#7B5CFF] bg-[#EFEAFF] dark:bg-[#7B5CFF]/25'
                  : 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#131F24]'
              }`}
            >
              <div className="text-xs font-extrabold text-[#5E3FE0] dark:text-[#B6A4FF]">
                Annual · Save 37%
              </div>
              <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums mt-0.5">
                1,499 ETB
              </div>
            </button>
          </div>

          {/* Method Switch */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7F7F7] dark:bg-[#131F24] rounded-xl mb-5">
            <button
              type="button"
              onClick={() => setMethod('telebirr')}
              className={`h-10 rounded-lg font-display font-bold text-sm cursor-pointer transition-colors ${
                method === 'telebirr'
                  ? 'bg-[#1CB0F6] text-white shadow-sm'
                  : 'text-[#777777] dark:text-slate-400'
              }`}
            >
              Telebirr
            </button>
            <button
              type="button"
              onClick={() => setMethod('cbe')}
              className={`h-10 rounded-lg font-display font-bold text-sm cursor-pointer transition-colors ${
                method === 'cbe'
                  ? 'bg-[#7B5CFF] text-white shadow-sm'
                  : 'text-[#777777] dark:text-slate-400'
              }`}
            >
              CBE Bank
            </button>
          </div>

          {/* Account Box */}
          <div
            className={`rounded-2xl border-2 p-4 ${
              method === 'telebirr'
                ? 'border-[#84D8FF] bg-[#F3FBFF] dark:bg-[#1CB0F6]/12 dark:border-[#1CB0F6]/50'
                : 'border-[#C9BCFF] bg-[#F6F3FF] dark:bg-[#7B5CFF]/15 dark:border-[#7B5CFF]/50'
            }`}
          >
            <div className="text-xs font-extrabold text-[#777777] dark:text-slate-300">
              {activeAccount.label}
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="font-mono font-bold text-xl sm:text-2xl text-[#3C3C3C] dark:text-white tabular-nums tracking-wide">
                {activeAccount.number}
              </div>
              <button
                type="button"
                onClick={() => handleCopy(activeAccount.number, method)}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white dark:bg-[#1B2B32] border border-[#E5E5E5] dark:border-[#2F4651] text-xs font-bold text-[#3C3C3C] dark:text-white cursor-pointer shrink-0"
              >
                {copiedKey === method ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#58CC02]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-2.5 text-sm font-bold text-[#3C3C3C] dark:text-slate-200">
              Account Name: <span className="text-[#1899D6] dark:text-[#38BDF8]">{activeAccount.name}</span>
            </div>
            <div className="mt-1 text-xs font-semibold text-[#777777] dark:text-slate-400">
              Amount to send: <strong className="text-[#3C3C3C] dark:text-white">{priceEtb} ETB</strong>
            </div>
          </div>

          <p className="mt-4 text-xs font-semibold text-[#777777] dark:text-slate-400 leading-relaxed">
            Nimo verifies every Telebirr and CBE transfer before turning on Plus. Once you upload a screenshot, the form locks until it is reviewed.
          </p>
        </div>

        {/* Step 2: Submit Receipt Reference OR LOCKED Pending Verification Card */}
        {pendingRequest ? (
          <div className="rounded-3xl border-2 border-[#FFC800] bg-[#FFFBEB] dark:bg-[#3A2E10] p-6 flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FFC800] text-[#78350F] flex items-center justify-center shadow-[0_3px_0_#D97706]">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                Payment Locked · Under Review
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#7C4A03] dark:text-[#FFE082] mt-1.5 max-w-sm leading-relaxed">
                We received your <strong>{pendingRequest.method.toUpperCase()}</strong> screenshot for{' '}
                <strong>{pendingRequest.amountEtb} ETB</strong> ({pendingRequest.plan}). To prevent double submissions, this form is locked until the owner approves or rejects your request.
              </p>
            </div>
            <div className="w-full rounded-2xl bg-white/85 dark:bg-[#131F24]/70 border border-[#FFC800]/60 p-3.5 text-left text-xs space-y-1">
              <div className="font-bold text-[#3C3C3C] dark:text-white">
                Sender: {pendingRequest.senderName}
              </div>
              <div className="font-semibold text-[#555555] dark:text-slate-300 font-mono">
                Account / Phone: {pendingRequest.senderAccount}
              </div>
              <div className="font-extrabold text-[#D97706] dark:text-[#FFC800]">
                Status: Waiting for approval
              </div>
            </div>
            {pendingRequest.screenshotDataUrl && (
              <button
                type="button"
                onClick={() =>
                  setZoomedShot({
                    url: pendingRequest.screenshotDataUrl!,
                    title: 'Your submitted payment screenshot',
                  })
                }
                className="btn-3d btn-3d-white px-4 h-10 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Submitted Screenshot</span>
              </button>
            )}
          </div>
        ) : (
        <form
          onSubmit={handleSubmitPayment}
          className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5 sm:p-6 flex flex-col gap-3.5"
        >
          <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white mb-1">
            2. Confirm Your Payment
          </h2>
          <div>
            <label className="block text-xs font-extrabold text-[#777777] dark:text-slate-400 mb-1">
              Sender Full Name
            </label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Abel Tsegaye"
              className="w-full h-11 px-4 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border-2 border-[#E5E5E5] dark:border-[#2F4651] font-semibold text-sm text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#7B5CFF]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-[#777777] dark:text-slate-400 mb-1">
              {method === 'telebirr' ? 'Your Telebirr Phone Number' : 'Your CBE Account Number'}
            </label>
            <input
              type="text"
              value={senderAccount}
              onChange={(e) => setSenderAccount(e.target.value)}
              placeholder={method === 'telebirr' ? '09xxxxxxxx' : '1000xxxxxxxxx'}
              className="w-full h-11 px-4 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border-2 border-[#E5E5E5] dark:border-[#2F4651] font-semibold text-sm text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#7B5CFF]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-[#777777] dark:text-slate-400 mb-1.5">
              Payment Screenshot (not a receipt ID)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                void processScreenshotFile(file);
              }}
              className="hidden"
            />

            {screenshotDataUrl ? (
              <div className="rounded-2xl border-2 border-[#58CC02] bg-[#F2FFE5] dark:bg-[#1E3512] p-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setZoomedShot({
                      url: screenshotDataUrl,
                      title: 'Your uploaded payment screenshot',
                    })
                  }
                  className="relative w-16 h-20 rounded-xl overflow-hidden border border-[#58CC02]/40 shrink-0 cursor-pointer group"
                  title="Preview screenshot"
                >
                  <img
                    src={screenshotDataUrl}
                    alt="Uploaded payment screenshot preview"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Eye className="w-4 h-4" />
                  </span>
                </button>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-extrabold text-[#46A302] dark:text-[#89E219] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Screenshot ready</span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#555555] dark:text-slate-300 truncate mt-0.5">
                    {screenshotName || 'Payment screenshot attached'}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[11px] font-bold text-[#1899D6] dark:text-[#38BDF8] hover:underline cursor-pointer"
                    >
                      Replace
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setScreenshotDataUrl(null);
                        setScreenshotName('');
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D93636] dark:text-[#FF8585] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  void processScreenshotFile(e.dataTransfer.files?.[0]);
                }}
                className={`w-full rounded-2xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                  dragging
                    ? 'border-[#7B5CFF] bg-[#EFEAFF] dark:bg-[#7B5CFF]/20'
                    : 'border-[#C9BCFF] dark:border-[#7B5CFF]/50 bg-[#F9F7FF] dark:bg-[#131F24] hover:border-[#7B5CFF]'
                }`}
              >
                {compressing ? (
                  <Loader2 className="w-7 h-7 animate-spin text-[#7B5CFF] mb-2" />
                ) : (
                  <span className="w-11 h-11 rounded-2xl bg-[#EFEAFF] dark:bg-[#7B5CFF]/25 text-[#5E3FE0] dark:text-[#C5B7FF] flex items-center justify-center mb-2">
                    <ImagePlus className="w-5 h-5" />
                  </span>
                )}
                <span className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white">
                  {compressing ? 'Preparing screenshot...' : 'Upload payment screenshot'}
                </span>
                <span className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 mt-1 max-w-xs leading-snug">
                  Tap or drop a clear screenshot of your {method === 'telebirr' ? 'Telebirr' : 'CBE'} transfer screen showing the amount, sender, and date.
                </span>
              </button>
            )}
          </div>

          {submitErr && (
            <p className="text-xs font-bold text-[#D93636] dark:text-[#FF8585] bg-[#FFDFE0] dark:bg-[#FF4B4B]/20 p-3 rounded-xl">
              {submitErr}
            </p>
          )}
          {submitMsg && (
            <p className="text-xs font-bold text-[#46A302] dark:text-[#89E219] bg-[#D7FFB8] dark:bg-[#58CC02]/20 p-3 rounded-xl">
              {submitMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-3d btn-3d-purple w-full h-13 rounded-2xl font-display font-bold text-base inline-flex items-center justify-center gap-2 mt-1 cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Submit Payment for Verification</span>
          </button>
        </form>
        )}
      </div>

      {/* My Payment Verification Status History */}
      {myRequests.length > 0 && (
        <div className="mt-8 rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5 sm:p-6">
          <h2 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white mb-4">
            Your Payment Submissions
          </h2>
          <div className="flex flex-col gap-3">
            {myRequests.map((req) => (
              <div
                key={req.requestId}
                className="p-4 rounded-2xl border border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7]/60 dark:bg-[#131F24] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {req.screenshotDataUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedShot({
                          url: req.screenshotDataUrl!,
                          title: `${req.method.toUpperCase()} · ${req.amountEtb} ETB screenshot`,
                        })
                      }
                      className="w-12 h-14 rounded-xl overflow-hidden border border-[#E5E5E5] dark:border-[#2F4651] shrink-0 cursor-pointer hover:opacity-90"
                      title="View payment screenshot"
                    >
                      <img
                        src={req.screenshotDataUrl}
                        alt="Submitted payment screenshot"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  )}
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#3C3C3C] dark:text-white">
                      {req.method.toUpperCase()} · {req.amountEtb} ETB ({req.plan})
                    </div>
                    <div className="text-xs font-semibold text-[#777777] dark:text-slate-400 truncate">
                      {req.screenshotDataUrl
                        ? `Screenshot attached · Sender: ${req.senderName}`
                        : `Legacy ref: ${req.referenceId}`}
                    </div>
                    {req.reviewNote && (
                      <div className="text-xs font-semibold text-[#777777] dark:text-slate-300 mt-1">
                        {req.reviewNote}
                      </div>
                    )}
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold whitespace-nowrap ${
                    req.status === 'approved'
                      ? 'text-[#46A302] dark:text-[#89E219]'
                      : req.status === 'rejected'
                        ? 'text-[#D93636] dark:text-[#FF8585]'
                        : 'text-[#D97706] dark:text-[#FFC800]'
                  }`}
                >
                  {req.status === 'approved' && <CheckCircle2 className="w-4 h-4" />}
                  {req.status === 'rejected' && <XCircle className="w-4 h-4" />}
                  {req.status === 'pending' && <Clock className="w-4 h-4" />}
                  <span className="capitalize">{req.status}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Owner Payment Verification Admin Panel */}
      {isAdmin && (
        <div className="mt-8 rounded-3xl border-2 border-[#7B5CFF] bg-[#F6F3FF] dark:bg-[#1B2B32] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                Owner Payment Verification Queue
              </h2>
              <p className="text-xs font-semibold text-[#5E3FE0] dark:text-[#B6A4FF]">
                Inspect each Telebirr or CBE payment screenshot before activating Nimo Plus.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadRequests()}
              className="btn-3d btn-3d-white px-4 h-9 rounded-xl font-bold text-xs cursor-pointer"
            >
              Refresh
            </button>
          </div>

          {loadingAdmin ? (
            <div className="py-6 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#7B5CFF]" />
            </div>
          ) : adminRequests.length === 0 ? (
            <p className="text-sm font-semibold text-[#777777] dark:text-slate-400">
              No payment requests submitted yet.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {adminRequests.map((req) => (
                <div
                  key={req.requestId}
                  className="p-4 rounded-2xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {req.screenshotDataUrl ? (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedShot({
                            url: req.screenshotDataUrl!,
                            title: `${req.userName} · ${req.method.toUpperCase()} · ${req.amountEtb} ETB`,
                          })
                        }
                        className="relative w-16 h-20 rounded-xl overflow-hidden border-2 border-[#7B5CFF]/50 shrink-0 cursor-pointer group"
                        title="Click to zoom payment screenshot"
                      >
                        <img
                          src={req.screenshotDataUrl}
                          alt={`Payment screenshot from ${req.userName}`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <Eye className="w-4 h-4" />
                        </span>
                      </button>
                    ) : null}
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#3C3C3C] dark:text-white">
                        {req.userName} (@{req.username}) · {req.method.toUpperCase()} · {req.amountEtb} ETB
                      </div>
                      <div className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-0.5">
                        Sender: {req.senderName} ({req.senderAccount}) · Plan: {req.plan}
                      </div>
                      {req.screenshotDataUrl ? (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedShot({
                              url: req.screenshotDataUrl!,
                              title: `${req.userName} · ${req.method.toUpperCase()} · ${req.amountEtb} ETB`,
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#1899D6] dark:text-[#38BDF8] hover:underline mt-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect Payment Screenshot</span>
                        </button>
                      ) : (
                        <div className="text-xs font-mono font-bold text-[#1899D6] dark:text-[#38BDF8] mt-1">
                          Legacy ref: {req.referenceId}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {req.status === 'pending' ? (
                      <>
                        <button
                          type="button"
                          disabled={reviewingId === req.requestId}
                          onClick={() => void handleAdminDecision(req, 'approved')}
                          className="btn-3d btn-3d-green px-4 h-10 rounded-xl font-bold text-xs cursor-pointer"
                        >
                          Approve & Grant Plus
                        </button>
                        <button
                          type="button"
                          disabled={reviewingId === req.requestId}
                          onClick={() => void handleAdminDecision(req, 'rejected')}
                          className="btn-3d btn-3d-red px-4 h-10 rounded-xl font-bold text-xs cursor-pointer"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span
                        className={`text-xs font-extrabold capitalize ${
                          req.status === 'approved' ? 'text-[#46A302]' : 'text-[#D93636]'
                        }`}
                      >
                        {req.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Free vs Nimo Plus Comparison Table */}
      <div className="mt-10 rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] overflow-hidden">
        <div className="grid grid-cols-[1fr_72px_92px] sm:grid-cols-[1fr_100px_120px] px-5 py-3.5 bg-[#F7F7F7] dark:bg-[#131F24] border-b-2 border-[#E5E5E5] dark:border-[#2F4651] text-xs font-extrabold text-[#777777] dark:text-slate-400">
          <span>Feature</span>
          <span className="text-center">Free</span>
          <span className="text-center text-[#5E3FE0] dark:text-[#B6A4FF]">Nimo Plus</span>
        </div>
        <div className="divide-y divide-[#E5E5E5] dark:divide-[#2F4651]">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="grid grid-cols-[1fr_72px_92px] sm:grid-cols-[1fr_100px_120px] px-5 py-3.5 items-center text-sm font-bold text-[#3C3C3C] dark:text-slate-100"
            >
              <span>{row.feature}</span>
              <span className="flex justify-center">
                {row.free ? (
                  <Check className="w-5 h-5 text-[#58CC02] stroke-[3]" />
                ) : (
                  <Minus className="w-4 h-4 text-[#CFCFCF] dark:text-slate-600" />
                )}
              </span>
              <span className="flex justify-center">
                <Check className="w-5 h-5 text-[#7B5CFF] stroke-[3]" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Payment Screenshot Lightbox */}
      <AnimatePresence>
        {zoomedShot && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setZoomedShot(null)}
          >
            <motion.div
              initial={{scale: 0.92, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              exit={{scale: 0.92, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#1B2B32] rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 border-b border-[#E5E5E5] dark:border-[#2F4651] flex items-center justify-between gap-3">
                <span className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                  {zoomedShot.title}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomedShot(null)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
                  aria-label="Close screenshot preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 bg-[#11191D] flex items-center justify-center max-h-[75vh] overflow-auto">
                <img
                  src={zoomedShot.url}
                  alt={zoomedShot.title}
                  className="max-w-full max-h-[68vh] rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
