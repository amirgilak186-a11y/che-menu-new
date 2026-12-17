import { useState, useEffect } from 'react'

export default function Header() {
  const [showMembership, setShowMembership] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const [form, setForm] = useState({
    name: '',
    phone: '',
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    alert('درخواست عضویت شما ثبت شد.')
    setShowMembership(false)
    setForm({ name: '', phone: '' })
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full px-3">
        <div
          className={`mx-auto mt-3 flex h-[68px] w-full max-w-[500px] items-center justify-between rounded-[22px] border px-2.5 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? 'border-white/10 bg-[#151515]/35'
              : 'border-[#303030] bg-[#151515]/95'
          }`}
        >

          {/* Three dots - Right */}
          <button
            type="button"
            onClick={() => setShowInfo(true)}
            aria-label="اطلاعات تماس"
            className="flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full border border-[#303030] bg-[#101010]/80 text-[#aaa] transition hover:border-orange-500/50 hover:text-orange-400"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="currentColor"
            >
              <circle cx="5" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="19" cy="12" r="1.8" />
            </svg>
          </button>

          {/* Center logo */}
          <div className="flex flex-col items-center justify-center">
            <div className="bg-gradient-to-r from-[#FF7908] via-[#FF3537] to-[#FF114F] bg-clip-text text-[29px] font-black leading-[34px] tracking-tight text-transparent">
              چه‌منویی
            </div>

            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-[#BEBEBE]">
              پلتفرم کافه‌گردی
            </span>
          </div>

          {/* Profile - Left */}
          <button
            type="button"
            onClick={() => setShowMembership(true)}
            aria-label="عضویت"
            className="flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full border border-[#303030] bg-[#101010]/80 text-[#aaa] transition hover:border-orange-500/50 hover:text-orange-400"
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c0-3.5 2.8-6 7-6s7 2.5 7 6" />
            </svg>
          </button>

        </div>
      </header>

      {/* Membership Modal */}
      {showMembership && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-5 backdrop-blur-sm"
          onClick={() => setShowMembership(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[380px] rounded-3xl border border-white/10 bg-[#171717] p-6 text-right shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-black text-white">
                عضویت در چه‌منویی
              </h2>

              <button
                type="button"
                onClick={() => setShowMembership(false)}
                className="text-2xl text-white/50"
              >
                ×
              </button>
            </div>

            <p className="mb-5 text-sm text-white/50">
              برای عضویت، اطلاعات خود را وارد کنید.
            </p>

            <label className="mb-2 block text-sm text-white/70">
              نام و نام خانوادگی
            </label>

            <input
              required
              type="text"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="نام شما"
              className="mb-4 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
            />

            <label className="mb-2 block text-sm text-white/70">
              شماره موبایل
            </label>

            <input
              required
              type="tel"
              value={form.phone}
              onChange={(event) =>
                setForm({ ...form, phone: event.target.value })
              }
              placeholder="09xxxxxxxxx"
              className="mb-5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-l from-orange-500 to-pink-600 py-3 font-bold text-white"
            >
              ثبت عضویت
            </button>
          </form>
        </div>
      )}

      {/* Contact Information Modal */}
      {showInfo && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/75 px-5 pt-24 backdrop-blur-sm"
          onClick={() => setShowInfo(false)}
        >
          <div
            className="w-full max-w-[380px] rounded-3xl border border-white/10 bg-[#171717] p-6 text-right shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-black text-white">
                درباره چه‌منویی
              </h2>

              <button
                type="button"
                onClick={() => setShowInfo(false)}
                className="text-2xl text-white/50"
              >
                ×
              </button>
            </div>

            <p className="mb-5 text-sm leading-7 text-white/55">
              راه‌های ارتباطی و اطلاعات پلتفرم چه‌منویی
            </p>

            <div className="space-y-4 text-sm text-white/75">
              <p>آدرس: گرگان، استان گلستان</p>

              <a
                href="https://instagram.com/example"
                target="_blank"
                rel="noreferrer"
                className="block transition hover:text-orange-400"
              >
                اینستاگرام: @example
              </a>

              <a
                href="https://t.me/example"
                target="_blank"
                rel="noreferrer"
                className="block transition hover:text-orange-400"
              >
                تلگرام: t.me/example
              </a>

              <a
                href="https://example.com"
                target="_blank"
                rel="noreferrer"
                className="block transition hover:text-orange-400"
              >
                وب‌سایت: example.com
              </a>

              <a
                href="tel:09366303500"
                dir="ltr"
                className="block text-right transition hover:text-orange-400"
              >
                تلفن: 0936-630-3500
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}