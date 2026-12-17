
export default function Hero({ searchTerm, onSearch }) {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-7 text-center sm:px-6 sm:pb-14 sm:pt-10">

      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-orange-500/[0.04] blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-pink-500/[0.04] blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Main title */}
        <h1 className="text-[25px] font-black leading-[1.8] text-white sm:text-5xl">
          خریدها منسوخ نمی‌شوند!
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-2 max-w-[340px] text-[16px] font-medium leading-[1.9] text-white/55 sm:mt-3 sm:max-w-none sm:text-3xl">
          بلکه شما رو وارد مسیر دیگه‌ای می‌کنند
        </p>

        {/* Search box */}
        <div className="mx-auto mt-8 flex h-[58px] w-full max-w-[920px] items-center rounded-full border border-white/15 bg-[#111111]/80 px-4 shadow-xl shadow-black/20 backdrop-blur-md transition focus-within:border-white/30 sm:mt-12 sm:h-[82px] sm:px-6">

          {/* Search icon */}
          <svg
            viewBox="0 0 24 24"
            width="25"
            height="25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="shrink-0 text-white/60 sm:h-9 sm:w-9"
          >
            <circle cx="10.8" cy="10.8" r="7.2" />
            <path d="m16.2 16.2 5 5" />
          </svg>

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="جستجو کافه یا کافه‌رستوران"
            aria-label="جستجوی کافه"
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-right text-sm text-white outline-none placeholder:text-white/40 sm:px-5 sm:text-2xl"
          />
        </div>

      </div>
    </section>
  )
}
