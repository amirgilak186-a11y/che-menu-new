
import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const cafes = [
  {
    id: 1,
    name: 'کافه میامی پلاس',
    province: 'گلستان',
    city: 'گرگان',
    type: 'کافه رستوران',
    image: '/images/miami-plus.jpg',
    slogan: 'یک تجربه متفاوت از طعم و آرامش',
    address: 'گرگان، عدالت 36',
  },
  {
    id: 2,
    name: 'کافه کیک استودیو',
    province: 'گلستان',
    city: 'گرگان',
    type: 'کافه',
    image: '/images/cake-studio.jpg',
    slogan: 'لحظه‌های شیرین زندگی',
    address: 'گرگان، بین عدالت 56 و 56/1',
  },
  {
    id: 3,
    name: 'کافه ایلا',
    province: 'خراسان رضوی',
    city: 'مشهد',
    type: 'کافه',
    image: '/images/ila.jpg',
    slogan: 'طعم لحظه‌های خوب',
    address: 'مشهد، مجیدیه 3. بین  محترم 3و5',
  },
  {
    id: 4,
    name: 'کافه نبات',
    province: 'خراسان رضوی',
    city: 'مشهد',
    type: 'کافه',
    image: '/images/nabat.jpg',
    slogan: 'برای لحظه‌هایی به یادماندنی',
    address: 'مشهد، فلسطسن 19',
  },
  {
    id: 5,
    name: 'کافه منگو',
    province: 'مازندران',
    city: 'ساری',
    type: 'کافه رستوران',
    image: '/images/mongo.jpg',
    slogan: 'طعم تازه، حس تازه',
    address: 'ساری، بلوار طالقاتی . ابتدای خیابان شهابی',
  },
  {
    id: 6,
    name: 'کافه سمت',
    province: 'مازندران',
    city: 'ساری',
    type: 'کافه',
    image: '/images/smt.jpg',
    slogan: 'جایی برای مکث و آرامش',
    address: 'ساری، خیابان پیوندی . پیوندی7',
  },
]

const provinces = ['همه', 'گلستان', 'خراسان رضوی', 'مازندران']

function normalizeText(value) {
  return value
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\s+/g, ' ')
    .trim()
}

function FanSlider({ items, onSelect }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const dragStart = useRef(null)
  const didDrag = useRef(false)

  if (!items.length) return null

  const positions = [-2, -1, 0, 1, 2]

  function move(direction) {
    setActiveIndex((current) =>
      (current + direction + items.length) % items.length
    )
  }

  function handlePointerDown(event) {
    dragStart.current = event.clientX
    didDrag.current = false
  }

  function handlePointerMove(event) {
    if (dragStart.current === null) return

    if (Math.abs(event.clientX - dragStart.current) > 35) {
      didDrag.current = true
    }
  }

  function handlePointerUp(event) {
    if (dragStart.current === null) return

    const difference = event.clientX - dragStart.current

    if (Math.abs(difference) > 35) {
      move(difference > 0 ? -1 : 1)
    }

    dragStart.current = null
  }

  function handleClickCapture(event) {
    if (didDrag.current) {
      event.preventDefault()
      event.stopPropagation()
      didDrag.current = false
    }
  }

  return (
    <>
      <div
        className="relative mx-auto mb-2 mt-2 h-[380px] w-full max-w-[540px] cursor-grab select-none overflow-hidden active:cursor-grabbing"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStart.current = null
        }}
        onClickCapture={handleClickCapture}
      >
        {positions.map((position) => {
          const index =
            (activeIndex + position + items.length) % items.length

          const cafe = items[index]
          const distance = Math.abs(position)

          return (
            <article
              key={`${cafe.id}-${position}`}
              onClick={() => {
                if (position === 0) {
                  onSelect(cafe)
                } else {
                  setActiveIndex(index)
                }
              }}
              className={`absolute left-1/2 top-3 h-[345px] w-[210px] cursor-pointer overflow-hidden rounded-[28px] border bg-[#151515] transition-all duration-500 ${
                position === 0
                  ? 'border-2 border-orange-500 shadow-[0_0_22px_#ff790833]'
                  : 'border-white/30'
              }`}
              style={{
                transform: `translateX(calc(-50% + ${position * 76}px)) rotate(${position * 9}deg) scale(${1 - distance * 0.07})`,
                zIndex: 10 - distance,
                opacity: distance === 2 ? 0.75 : 1,
              }}
            >
              <img
                src={cafe.image}
                alt={cafe.name}
                draggable="false"
                className="pointer-events-none h-full w-full object-cover"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/10" />

              <div className="pointer-events-none absolute bottom-0 right-0 w-full p-4 text-right">
                <h3 className="text-base font-black text-white">
                  {cafe.name}
                </h3>
                <p className="mt-1 text-xs text-white/70">
                  {cafe.city} · {cafe.type}
                </p>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mx-auto mb-8 w-full max-w-[540px] rounded-xl border border-orange-500/20 bg-[#151515] px-4 py-4 text-center">
        <p className="text-sm font-bold leading-7 text-orange-300">
          {items[activeIndex].slogan}
        </p>
      </div>
    </>
  )
}

function CafeCard({ cafe, onClick, square = false }) {
  return (
    <article
      onClick={onClick}
      className={`group relative w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition duration-300 hover:-translate-y-1 hover:border-orange-400/50 ${
        square ? 'h-[180px]' : 'aspect-[16/9]'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#292929] via-[#191919] to-[#101010]">
        {cafe.image && (
          <img
            src={cafe.image}
            alt={cafe.name}
            className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105"
          />
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

      <div className="absolute right-2 top-2 rounded-md border border-white/10 bg-black/50 px-2 py-1 text-[10px] text-white/80">
        {cafe.type}
      </div>

      <div className="absolute inset-x-3 bottom-3">
        <h3 className="text-base font-extrabold leading-6 text-white">
          {cafe.name}
        </h3>
        <p className="mt-1 text-xs text-white/60">{cafe.city}</p>
      </div>
    </article>
  )
}

function CafeRow({ items, square = false, onSelect }) {
  return (
    <div className="flex snap-x snap-mandatory flex-nowrap gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain pb-3 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((cafe) => (
        <div
          key={cafe.id}
          className={`shrink-0 snap-start ${
            square
              ? 'w-[180px] min-w-[180px]'
              : 'w-[280px] min-w-[280px]'
          }`}
        >
          <CafeCard
            cafe={cafe}
            square={square}
            onClick={() => onSelect(cafe)}
          />
        </div>
      ))}
    </div>
  )
}

export default function Cafes({ searchTerm = '' }) {
  const navigate = useNavigate()

  const [activeProvince, setActiveProvince] = useState('همه')
  const [selectedCafe, setSelectedCafe] = useState(null)

  const normalizedSearch = normalizeText(searchTerm)

  const filteredCafes = cafes.filter((cafe) => {
    const matchesProvince =
      activeProvince === 'همه' || cafe.province === activeProvince

    const searchableText = normalizeText(
      `${cafe.name} ${cafe.province} ${cafe.city} ${cafe.type} ${cafe.address}`
    )

    return (
      matchesProvince &&
      (!normalizedSearch || searchableText.includes(normalizedSearch))
    )
  })

  const isSearching = normalizedSearch.length > 0

  const firstRow = filteredCafes
  const secondRow = isSearching ? [] : filteredCafes.slice(0, 3)
  const thirdRow = isSearching ? [] : filteredCafes.slice(3, 6)

  function openCafe(cafe) {
    setSelectedCafe(cafe)
  }

  function closeCafe() {
    setSelectedCafe(null)
  }

  function openCafeMenu() {
    navigate(`/cafe/${selectedCafe.id}/menu`, {
      state: { cafeName: selectedCafe.name },
    })
  }

  return (
    <section
      id="cafes"
      className="mx-auto w-full max-w-6xl px-3 py-4 sm:px-5 sm:py-6"
    >
      {!isSearching && (
        <FanSlider items={cafes} onSelect={openCafe} />
      )}

      <div className="mb-6 flex flex-wrap items-center justify-start gap-2">
        {provinces.map((province) => (
          <button
            key={province}
            type="button"
            onClick={() => setActiveProvince(province)}
            className={`rounded-xl border px-3 py-2 text-xs font-bold transition duration-300 sm:px-5 sm:py-2.5 sm:text-sm ${
              activeProvince === province
                ? 'border-orange-500 bg-orange-500 text-white'
                : 'border-white/10 bg-[#151515] text-white/60 hover:border-orange-400/50 hover:text-white'
            }`}
          >
            {province}
          </button>
        ))}
      </div>

      {filteredCafes.length > 0 ? (
        <>
          <div className="mb-7">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white/80">
                {isSearching ? 'نتایج جست‌وجو' : 'کافه‌های منتخب'}
              </h3>
              <span className="text-xs text-white/30">
                {filteredCafes.length} کافه
              </span>
            </div>

            <CafeRow items={firstRow} square onSelect={openCafe} />
          </div>

          {!isSearching && (
            <>
              <div className="mb-7">
                <h3 className="mb-3 text-sm font-bold text-white/80">
                  پیشنهادهای ویژه
                </h3>
                <CafeRow items={secondRow} onSelect={openCafe} />
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold text-white/80">
                  بیشتر کشف کن
                </h3>
                <CafeRow items={thirdRow} onSelect={openCafe} />
              </div>
            </>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#151515] px-5 py-12 text-center">
          <p className="text-lg font-bold text-white/80">
            کافه‌ای پیدا نشد!
          </p>
          <p className="mt-3 text-sm text-white/40">
            نام کافه، شهر یا استان دیگری رو امتحان کن.
          </p>
        </div>
      )}

      {selectedCafe && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={closeCafe}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[#111111] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#292929] to-[#101010] sm:h-72">
              {selectedCafe.image && (
                <img
                  src={selectedCafe.image}
                  alt={selectedCafe.name}
                  className="h-full w-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-black/45" />

              <button
                type="button"
                onClick={closeCafe}
                className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-xl text-white transition hover:bg-white/20"
                aria-label="بستن"
              >
                ×
              </button>

              <div className="absolute inset-x-5 bottom-5">
                <h2 className="text-2xl font-black text-white sm:text-3xl">
                  {selectedCafe.name}
                </h2>
                <p className="mt-2 text-sm text-white/70">
                  {selectedCafe.type}
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <div className="overflow-hidden rounded-xl border border-orange-500/20 bg-orange-500/10 px-4 py-5">
                <p className="cafe-moving-text whitespace-nowrap text-center text-sm font-bold text-orange-300">
                  {selectedCafe.slogan}
                  <span className="mx-16">{selectedCafe.slogan}</span>
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs text-white/40">آدرس کافه</p>
                <p className="mt-2 text-sm font-medium text-white/80">
                  {selectedCafe.address}
                </p>
              </div>

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  onClick={openCafeMenu}
                  className="flex-1 rounded-xl bg-gradient-to-l from-orange-500 to-pink-500 px-4 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  مشاهده منو
                </button>

                <button
                  type="button"
                  className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-bold text-white/70"
                >
                  تلفن
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes cafeMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(50%); }
        }

        .cafe-moving-text {
          display: inline-block;
          min-width: max-content;
          animation: cafeMarquee 12s linear infinite;
        }
      `}</style>
    </section>
  )
}
