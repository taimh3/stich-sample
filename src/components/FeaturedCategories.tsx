import { Screen } from '../types';

interface FeaturedCategoriesProps {
  setScreen: (screen: Screen) => void;
  setGenderFilter: (gender: 'all' | 'men' | 'women' | 'accessories') => void;
}

export default function FeaturedCategories({ setScreen, setGenderFilter }: FeaturedCategoriesProps) {
  const categories = [
    {
      id: 'men',
      title: 'NAM',
      desc: 'Sắc sảo, chỉn chu & cuốn hút',
      colSpan: 'md:col-span-4',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUr5cmFAzUp55nuWLsYsOt-0hFRw0lNqPLnofyjubZxrvjBc3ZvwkR0UgtPD8F-Dpv-BDlcn_IFH4gWopcqWZxkX9QPigI2idGdoyYgPbAD_NBZzOoOoKGVm7naCJJ6P6W-J91C6k97fZJZRu7-JImZzI0SWYzsRF-cH5RowWmSnipXFguWg-ziKxvb2lwKQ3a02Qmic15R3T6PTajJu8I45I3qF9LSGNDWjchhQ1Ie7y1jzyC-m_MptVsRfetDzF0GpbuqDTTeVGk'
    },
    {
      id: 'women',
      title: 'NỮ',
      desc: 'Thanh tao, quý phái & quyến rũ',
      colSpan: 'md:col-span-5',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsmsuBSE0_RYSYQ5q6YzM_o2hESQYqmThO2dxr5_hIx9GShUTnQuT-r1zsHaeHzVZBjAwu79Dlat-xSRo72X5dldziG6uNEokFsvzBfrJR98P_iIMQKqOAPX38dydWXDq_Xqg1QmqWy_lqIF2fLVQGjRrOA2UJw0ByIpllaBuKOz7oGI1j9Jzob-6oSEH1j6TvQsyg2x5t3bJObj1hjh7e9mYMcksQ32w1TD9iF4Po0caZsV6lQR0UEMJoupMzdbde5dhYbsUaHsP1'
    },
    {
      id: 'accessories',
      title: 'PHỤ KIỆN',
      desc: 'Điểm nhấn xa xỉ tôn vinh khí chất',
      colSpan: 'md:col-span-3',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxMvZkkjk2j9VbnE_wXobSloxLlsOf4dfdKs4jMkBlPv1dA2gg8lqv2asZZtTmcYAHJO8pTWwWGfqP4f18Jpu0sQ1w8pIAnX3DWstN5No3U-7TYeZ2jKNqefh6GlkhqCdyft1z8FN4Fj13JXdfZlyannwRHPQ7kHVDd0TBVjKKVijq4q_qWc6ZrwshGoid-gV55Sd96u46ZvOEFE3XY-31f3smSzkSMJJIQ5clyXmUxiDVhSrCdbsMjfc6F_vKp6V9m6Asj9tuvpPb'
    }
  ];

  const handleCategoryClick = (genderId: string) => {
    setGenderFilter(genderId as 'all' | 'men' | 'women' | 'accessories');
    setScreen('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto relative z-10">
      {/* Grid title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div className="max-w-2xl select-none">
          <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-indigo-400 block mb-2 uppercase">CHẤT LIỆU THƯỢNG HẠNG</span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white uppercase">Khám Phá Phong Cách</h3>
          <p className="font-sans text-sm text-neutral-300 mt-2">
            Tôn vinh cá tính độc bản qua những phom dáng kinh điển dệt khâu thủ công vô cùng tỉ mỉ và chọn lọc khắt khe.
          </p>
        </div>
        <button
          onClick={() => handleCategoryClick('all')}
          className="font-sans text-xs tracking-widest font-bold text-white border-b border-white/60 pb-1 hover:text-indigo-400 hover:border-indigo-400 transition-colors uppercase self-start md:self-end cursor-pointer"
        >
          XEM TẤT CẢ DANH MỤC
        </button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[90vh] md:h-[600px]">
        {categories.map((c) => (
          <div
            key={c.id}
            onClick={() => handleCategoryClick(c.id)}
            className={`${c.colSpan} relative group overflow-hidden cursor-pointer bg-white/5 border border-white/10 rounded-2xl shadow-xl`}
          >
            {/* Background image zoom transition */}
            <img
              src={c.image}
              alt={c.title}
              className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              loading="lazy"
            />
            {/* Dark vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity group-hover:opacity-90" />
            
            {/* Texts block */}
            <div className="absolute bottom-8 left-8 right-8 text-white flex flex-col items-start translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
              <span className="font-sans text-[10px] tracking-[0.25em] font-semibold text-neutral-300 mb-1 uppercase">CATEGORY</span>
              <h4 className="font-serif text-xl sm:text-2xl font-bold mb-1 tracking-wider uppercase">{c.title}</h4>
              <p className="font-sans text-xs text-neutral-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-1">{c.desc}</p>
              <span className="font-sans text-[10px] tracking-widest font-bold pb-0.5 border-b border-white hover:text-brand-gold hover:border-brand-gold transition-colors block uppercase">
                XEM CHI TIẾT
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
