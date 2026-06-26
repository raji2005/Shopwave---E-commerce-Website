import { useState } from "react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function Shop() {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [modalProduct, setModalProduct] = useState(null);

  let filtered = [...PRODUCTS];
  if (activeCat !== "All") filtered = filtered.filter(p => p.cat === activeCat);
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.cat.toLowerCase().includes(search.toLowerCase()));
  if (priceFilter) {
    const [mn, mx] = priceFilter === "100+" ? [100, 99999] : priceFilter.split("-").map(Number);
    filtered = filtered.filter(p => p.price >= mn && p.price <= mx);
  }
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-3xl font-extrabold mb-1">Discover Products</h1>
        <p className="text-gray-400 text-sm">Thousands of products at your fingertips</p>
      </div>

      <div className="flex gap-3 mb-4 flex-wrap">
        <div className="flex-1 min-w-[200px] relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white outline-none focus:border-[#F5A623]"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white outline-none" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="name">Name A→Z</option>
        </select>
        <select className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white outline-none" value={priceFilter} onChange={e => setPriceFilter(e.target.value)}>
          <option value="">All Prices</option>
          <option value="0-25">Under $25</option>
          <option value="25-50">$25–$50</option>
          <option value="50-100">$50–$100</option>
          <option value="100+">Over $100</option>
        </select>
      </div>

      <div className="flex gap-2 flex-wrap mb-5">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${activeCat === cat ? "bg-[#0F1923] text-white border-[#0F1923]" : "bg-white text-gray-500 border-gray-200 hover:border-[#0F1923] hover:text-[#0F1923]"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-3">🔍</div>
          <div className="font-bold text-lg mb-1">No products found</div>
          <div className="text-sm">Try adjusting your search or filters</div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onClick={() => setModalProduct(p)} />
          ))}
        </div>
      )}

      {modalProduct && <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />}
    </div>
  );
}