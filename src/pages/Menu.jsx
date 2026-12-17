
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const menus = {
  1: {
    categories: [
      {
        id: 'hot',
        title: 'نوشیدنی‌های گرم',
        items: [
          { name: 'اسپرسو', price: '۲۱۰,۰۰۰', description: 'قهوه اسپرسو تازه و غلیظ', image: '/images/menu/miami/espresso.jpg' },
          { name: 'کاپوچینو', price: '۲۴۰,۰۰۰', description: 'اسپرسو با شیر و فوم لطیف', image: '/images/menu/miami/cappuccino.jpg' },
          { name: 'لاته', price: '۲۵۰,۰۰۰', description: 'ترکیب اسپرسو و شیر تازه', image: '/images/menu/miami/latte.jpg' },
        ],
      },
      {
        id: 'cold',
        title: 'نوشیدنی‌های سرد',
        items: [
          { name: 'آیس لاته', price: '۲۶۰,۰۰۰', description: 'اسپرسو، شیر سرد و یخ', image: '/images/menu/miami/iced-latte.jpg' },
        ],
      },
      {
        id: 'food',
        title: 'غذا و فست‌فود',
        items: [
          { name: 'چیزبرگر مخصوص', price: '۴۲۰,۰۰۰', description: 'برگر گوشت با پنیر و سس مخصوص', image: '/images/menu/miami/burger.jpg' },
          { name: 'پیتزا مخصوص', price: '۵۲۰,۰۰۰', description: 'قارچ، پنیر و مواد تازه', image: '/images/menu/miami/pizza.jpg' },
        ],
      },
    ],
  },

  2: {
    categories: [
      {
        id: 'hot',
        title: 'نوشیدنی‌های گرم',
        items: [
          { name: 'قهوه ترک', price: '۲۲۰,۰۰۰', description: 'قهوه ترک با عطر و طعم اصیل', image: '/images/menu/cake-studio/turkish.jpg' },
          { name: 'هات چاکلت', price: '۲۵۰,۰۰۰', description: 'شکلات داغ با شیر تازه', image: '/images/menu/cake-studio/hot-chocolate.jpg' },
        ],
      },
      {
        id: 'cakes',
        title: 'کیک و دسر',
        items: [
              { name: 'چیزکیک', price: '۳۲۰,۰۰۰', description: 'چیزکیک تازه با بافت لطیف', image: '/images/menu/cake-studio/cheesecake.jpg'}
        ],
      },
      {
        id: 'cold',
        title: 'نوشیدنی‌های سرد',
        items: [
          { name: 'آیس موکا', price: '۲۷۰,۰۰۰', description: 'قهوه سرد با شکلات', image: '/images/menu/cake-studio/iced-mocha.jpg' },
          { name: 'شیک توت‌فرنگی', price: '۲۹۰,۰۰۰', description: 'شیک با طعم توت‌فرنگی', image: '/images/menu/cake-studio/strawberry.jpg' },
        ],
      },
    ],
  },

  3: {
    categories: [
      {
        id: 'hot',
        title: 'نوشیدنی‌های گرم',
        items: [
          { name: 'آمریکانو', price: '۲۲۰,۰۰۰', description: 'قهوه با عطر و طعم قوی', image: '/images/menu/ila/americano.jpg' },
          { name: 'کاپوچینو', price: '۲۴۰,۰۰۰', description: 'اسپرسو و فوم شیر', image: '/images/menu/ila/cappuccino.jpg' },
        ],
      },
      {
        id: 'cold',
        title: 'نوشیدنی‌های سرد',
        items: [
          { name: 'آیس آمریکانو', price: '۲۳۰,۰۰۰', description: 'قهوه اسپرسو با آب سرد و یخ', image: '/images/menu/ila/iced-americano.jpg' },
      
        ],
      },
      {
        id: 'food',
        title: 'غذا و میان‌وعده',
        items: [
          { name: 'ساندویچ مرغ', price: '۳۴۰,۰۰۰', description: 'مرغ گریل با سبزیجات تازه', image: '/images/menu/ila/chicken.jpg' },
          { name: 'پاستا آلفردو', price: '۴۲۰,۰۰۰', description: 'پاستا با سس آلفردو و قارچ', image: '/images/menu/ila/alfredo.jpg' },
        ],
      },
    ],
  },

  4: {
    categories: [
      {
        id: 'hot',
        title: 'نوشیدنی‌های گرم',
        items: [
          { name: 'قهوه فرانسه', price: '۲۲۰,۰۰۰', description: 'قهوه دمی با عطر دلنشین', image: '/images/menu/nabat/french.jpg' },
          { name: 'موکا', price: '۲۶۰,۰۰۰', description: 'اسپرسو و شکلات و شیر', image: '/images/menu/nabat/mocha.jpg' },
        ],
      },
      {
        id: 'dessert',
        title: 'دسر و شیرینی',
        items: [
          { name: 'وافل شکلاتی', price: '۳۲۰,۰۰۰', description: 'وافل تازه با شکلات', image: '/images/menu/nabat/waffle.jpg' },

        ],
      },
      {
        id: 'cold',
        title: 'نوشیدنی‌های سرد',
        items: [
          { name: 'آیس لاته', price: '۲۵۰,۰۰۰', description: 'اسپرسو و شیر سرد', image: '/images/menu/nabat/iced-latte.jpg' },
          { name: 'شیک شکلات', price: '۲۹۰,۰۰۰', description: 'شیک شکلاتی خنک', image: '/images/menu/nabat/chocolate-shake.jpg' },
        ],
      },
    ],
  },

  5: {
    categories: [
      {
        id: 'hot',
        title: 'نوشیدنی‌های گرم',
        items: [
          { name: 'اسپرسو دوبل', price: '۲۳۰,۰۰۰', description: 'دو شات اسپرسوی تازه', image: '/images/menu/mongo/double-espresso.jpg' },
          { name: 'لاته کارامل', price: '۲۸۰,۰۰۰', description: 'لاته با طعم کارامل', image: '/images/menu/mongo/caramel-latte.jpg' },
        ],
      },
      {
        id: 'cold',
        title: 'نوشیدنی‌های سرد',
        items: [
          { name: 'فراپه', price: '۲۷۰,۰۰۰', description: 'نوشیدنی قهوه خنک و کف‌دار', image: '/images/menu/mongo/frappe.jpg' },
          
        ],
      },
      {
        id: 'food',
        title: 'غذا و فست‌فود',
        items: [
          { name: 'پیتزا پپرونی', price: '۴۸۰,۰۰۰', description: 'پیتزا با پنیر و پپرونی', image: '/images/menu/mongo/pepperoni.jpg' },
          { name: 'برگر مخصوص', price: '۴۳۰,۰۰۰', description: 'برگر گوشت با سس مخصوص', image: '/images/menu/mongo/burger.jpg' },
        ],
      },
    ],
  },

  6: {
    categories: [
      {
        id: 'hot',
        title: 'نوشیدنی‌های گرم',
        items: [
          { name: 'کاپوچینو', price: '۲۴۰,۰۰۰', description: 'اسپرسو با فوم شیر', image: '/images/menu/samt/cappuccino.jpg' },
          { name: 'هات چاکلت', price: '۲۵۰,۰۰۰', description: 'شکلات داغ و شیر تازه', image: '/images/menu/samt/hot-chocolate.jpg' },
        ],
      },
      {
        id: 'cold',
        title: 'نوشیدنی‌های سرد',
        items: [
          { name: 'آیس موکا', price: '۲۷۰,۰۰۰', description: 'قهوه سرد با شکلات', image: '/images/menu/samt/iced-mocha.jpg' },
        ],
      },
      {
        id: 'food',
        title: 'غذا و میان‌وعده',
        items: [
          { name: 'پاستا آلفردو', price: '۴۲۰,۰۰۰', description: 'پاستا با مرغ و سس آلفردو', image: '/images/menu/samt/alfredo.jpg' },
          { name: 'سیب‌زمینی ویژه', price: '۲۵۰,۰۰۰', description: 'سیب‌زمینی با پنیر و سس مخصوص', image: '/images/menu/samt/fries.jpg' },
        ],
      },
    ],
  },
}

function FoodCard({ item }) {
  const [imageLoaded, setImageLoaded] = useState(true)

  return (
    <article className="flex min-h-[205px] min-w-0 flex-col rounded-2xl border border-white/10 bg-[#171717] p-3 shadow-lg shadow-black/10">
      <div className="flex items-start gap-2">
        <div className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-xl bg-[#242424]">
          {imageLoaded && (
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
              onError={() => setImageLoaded(false)}
            />
          )}

          {!imageLoaded && (
            <div className="flex h-full w-full items-center justify-center text-[10px] text-white/30">
              تصویر غذا
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 pt-1 text-left">
          <span className="block text-[12px] font-black leading-6 text-orange-400">
            {item.price}
          </span>
          <span className="text-[10px] text-white/40">تومان</span>
        </div>
      </div>

      <div className="my-3 h-px w-full bg-white/10" />

      <h3 className="break-words text-right text-[13px] font-bold leading-7 text-white">
        {item.name}
      </h3>

      <p className="mt-1 break-words text-right text-[11px] leading-6 text-white/45">
        {item.description}
      </p>
    </article>
  )
}

export default function Menu({ cafeId, cafeName }) {
  const navigate = useNavigate()
  const menu = menus[cafeId] || menus[1]

  return (
    <main className="min-h-screen bg-black">
      <div className="dark-pattern mx-auto min-h-screen w-full max-w-[600px] overflow-hidden">

        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101010]/90 px-4 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-white/70 transition hover:bg-white/10"
            >
              بازگشت
            </button>

            <h1 className="text-lg font-black text-white">
              {cafeName || 'منوی کافه'}
            </h1>

            <div className="w-[60px]" />
          </div>
        </header>

        <div className="px-4 pb-12 pt-6">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-black text-white">
              منوی اختصاصی
            </h2>
            <p className="mt-2 text-xs text-white/40">
              طعم‌های خوشمزه و انتخاب‌های متنوع
            </p>
          </div>

          <nav className="sticky top-[72px] z-30 mb-7 flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-[#111111]/90 p-2 backdrop-blur-xl">
            {menu.categories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="shrink-0 rounded-xl bg-white/5 px-4 py-2.5 text-xs font-bold text-white/70 transition hover:bg-orange-500/20 hover:text-orange-400"
              >
                {category.title}
              </a>
            ))}
          </nav>

          <div className="space-y-9">
            {menu.categories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-36"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-gradient-to-b from-orange-400 to-pink-600" />
                  <h2 className="text-base font-black text-white">
                    {category.title}
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {category.items.map((item) => (
                    <FoodCard
                      key={item.name}
                      item={item}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-white/30">
          چه‌منویی | منوی دیجیتال کافه‌ها
        </footer>
      </div>
    </main>
  )
}
