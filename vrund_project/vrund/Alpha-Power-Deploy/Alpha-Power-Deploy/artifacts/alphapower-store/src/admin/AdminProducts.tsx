import { useState } from 'react';
import { Plus, Search, Pencil, Trash2, X, Upload, Check, AlertCircle } from 'lucide-react';
import { useProducts, type Product } from '../context/ProductContext';

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct, categories } = useProducts();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // Dialog state
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Grooming');
  const [customCategory, setCustomCategory] = useState('');
  const [price, setPrice] = useState('28');
  const [originalPrice, setOriginalPrice] = useState('');
  const [badge, setBadge] = useState<string>('');
  const [inStock, setInStock] = useState(true);
  const [stock, setStock] = useState('20');
  const [size, setSize] = useState('32 Capsules');
  const [brand, setBrand] = useState('AlphaPower');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [hoverImage, setHoverImage] = useState('');
  
  // Dynamic arrays
  const [benefits, setBenefits] = useState<string[]>(['']);
  const [ingredients, setIngredients] = useState<{ name: string; desc: string; image: string }[]>([
    { name: '', desc: '', image: '' }
  ]);

  const openAdd = () => {
    setEditingId(null);
    setName('');
    setCategory('Grooming');
    setCustomCategory('');
    setPrice('28');
    setOriginalPrice('');
    setBadge('');
    setInStock(true);
    setStock('20');
    setSize('32 Capsules');
    setBrand('AlphaPower');
    setDescription('');
    setImage('');
    setHoverImage('');
    setBenefits(['']);
    setIngredients([{ name: '', desc: '', image: '' }]);
    setIsOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setName(p.name);
    if (categories.includes(p.category)) {
      setCategory(p.category);
      setCustomCategory('');
    } else {
      setCategory('Custom');
      setCustomCategory(p.category);
    }
    setPrice(String(p.price));
    setOriginalPrice(p.originalPrice ? String(p.originalPrice) : '');
    setBadge(p.badge || '');
    setInStock(p.inStock);
    setStock(String(p.stock));
    setSize(p.size);
    setBrand(p.brand);
    setDescription(p.description);
    setImage(p.image);
    setHoverImage(p.hoverImage || '');
    setBenefits(p.benefits.length > 0 ? [...p.benefits] : ['']);
    setIngredients(p.ingredients.length > 0 ? [...p.ingredients.map(i => ({ ...i }))] : [{ name: '', desc: '', image: '' }]);
    setIsOpen(true);
  };

  const handleDelete = (id: number, productName: string) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      deleteProduct(id);
    }
  };

  // Image Upload helper
  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setter(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleIngredientImageFile = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const newIng = [...ingredients];
      newIng[idx] = { ...newIng[idx], image: ev.target?.result as string };
      setIngredients(newIng);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const resolvedCategory = category === 'Custom' ? customCategory.trim() : category;
    const parsedPrice = parseFloat(price) || 0;
    const parsedOriginalPrice = originalPrice ? parseFloat(originalPrice) : null;
    const parsedStock = parseInt(stock) || 0;

    const cleanBenefits = benefits.map(b => b.trim()).filter(Boolean);
    const cleanIngredients = ingredients.filter(i => i.name.trim() && i.desc.trim());

    // Combine images: primary image is index 0 of images list
    const galleryImages = [image];
    if (hoverImage) galleryImages.push(hoverImage);

    const productPayload = {
      name: name.trim(),
      category: resolvedCategory || 'Other',
      price: parsedPrice,
      originalPrice: parsedOriginalPrice,
      badge: badge || null,
      inStock: inStock && parsedStock > 0,
      stock: parsedStock,
      size,
      brand,
      image,
      hoverImage,
      images: galleryImages,
      description: description.trim(),
      benefits: cleanBenefits.length > 0 ? cleanBenefits : ['Premium Quality'],
      ingredients: cleanIngredients,
    };

    if (editingId !== null) {
      updateProduct(editingId, productPayload);
    } else {
      addProduct(productPayload);
    }
    setIsOpen(false);
  };

  // Filter products
  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Products</h1>
          <p className="text-sm text-gray-500 mt-1">Add, update, or remove storefront catalog products</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md active:scale-98 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name or category..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 outline-none text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50/50"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">Filter:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full sm:w-48 border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none bg-white text-gray-700 focus:border-blue-500"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid List */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No products found</p>
            <p className="text-xs text-gray-400 mt-1">Try resetting your filters or search terms</p>
          </div>
        ) : (
          <div className="overflow-auto max-h-[600px] relative">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4 sticky top-0 bg-gray-50 z-10 border-b border-gray-200 shadow-[inset_0_-1px_0_rgba(229,231,235,1)]">Product</th>
                  <th className="px-6 py-4 sticky top-0 bg-gray-50 z-10 border-b border-gray-200 shadow-[inset_0_-1px_0_rgba(229,231,235,1)]">Category</th>
                  <th className="px-6 py-4 sticky top-0 bg-gray-50 z-10 border-b border-gray-200 shadow-[inset_0_-1px_0_rgba(229,231,235,1)]">Price</th>
                  <th className="px-6 py-4 sticky top-0 bg-gray-50 z-10 border-b border-gray-200 shadow-[inset_0_-1px_0_rgba(229,231,235,1)]">Stock</th>
                  <th className="px-6 py-4 sticky top-0 bg-gray-50 z-10 border-b border-gray-200 shadow-[inset_0_-1px_0_rgba(229,231,235,1)]">Badge</th>
                  <th className="px-6 py-4 text-right sticky top-0 bg-gray-50 z-10 border-b border-gray-200 shadow-[inset_0_-1px_0_rgba(229,231,235,1)]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center p-1 border border-gray-100 overflow-hidden flex-none">
                        {p.image ? (
                          <img src={p.image} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" />
                        ) : (
                          <div className="text-[10px] text-gray-300">No Image</div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.size} · {p.brand}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium uppercase tracking-wider">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">${p.price.toFixed(2)}</div>
                      {p.originalPrice && (
                        <div className="text-xs text-gray-400 line-through">${p.originalPrice.toFixed(2)}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {p.inStock && p.stock > 0 ? (
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                          {p.stock} in stock
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-red-50 text-red-700 rounded-full text-xs font-medium">
                          Out of stock
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {p.badge ? (
                        <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {p.badge}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-300">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(p)}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                          title="Edit Product"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Form Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 flex-none">
              <h2 className="text-lg font-bold text-gray-900">
                {editingId !== null ? `Edit Product: ${name.substring(0, 30)}...` : 'Add New Product'}
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-700 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scroll Content */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Product Name */}
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Product Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. BeardForge Beard Growth & Density Oil"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Category Selector */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Category</label>
                  <div className="flex gap-2">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="flex-1 border border-gray-200 rounded-xl px-3 py-3 text-sm bg-white"
                    >
                      <option value="Hair Care">Hair Care</option>
                      <option value="Vitamin">Vitamin</option>
                      <option value="Supplement">Supplement</option>
                      <option value="Grooming">Grooming</option>
                      <option value="Personal Care">Personal Care</option>
                      <option value="Custom">Custom / Other Category</option>
                    </select>
                  </div>
                  {category === 'Custom' && (
                    <input
                      type="text"
                      required
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      placeholder="Type custom category name..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mt-2 outline-none focus:border-blue-500"
                    />
                  )}
                </div>

                {/* Size / Specs */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Size / Specification</label>
                  <input
                    type="text"
                    required
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    placeholder="e.g. 32 Capsules or 50ml"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Price ($)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Original Price / Discount */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Original Price ($) (Optional)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    placeholder="Leave blank if no discount"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Stock Quantity */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Stock Quantity</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Badge Status */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Badge Status</label>
                  <select
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm bg-white"
                  >
                    <option value="">No Badge</option>
                    <option value="New">New</option>
                    <option value="Sale">Sale</option>
                    <option value="Best Sellers">Best Sellers</option>
                  </select>
                </div>

                {/* Brand */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Brand</label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                {/* In Stock toggle */}
                <div className="flex items-center gap-3 pt-3 md:pt-6">
                  <input
                    type="checkbox"
                    id="inStockCheckbox"
                    checked={inStock}
                    onChange={(e) => setInStock(e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 accent-blue-600 cursor-pointer"
                  />
                  <label htmlFor="inStockCheckbox" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">
                    Available for Purchase (In Stock)
                  </label>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide detailed description of the product..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50/20"
                />
              </div>

              {/* Image Sections */}
              <div className="border-t border-gray-100 pt-6">
                <h3 className="text-sm font-bold text-gray-900 mb-4">Product Visuals</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Default Image */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Default Product Image</label>
                    <div className="flex gap-4 items-start">
                      <div className="w-24 h-24 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center p-2 overflow-hidden flex-none">
                        {image ? (
                          <img src={image} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" />
                        ) : (
                          <Upload className="w-6 h-6 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          value={image}
                          onChange={(e) => setImage(e.target.value)}
                          placeholder="Paste image URL here..."
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-500"
                        />
                        <div className="relative">
                          <button
                            type="button"
                            className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                            onClick={() => document.getElementById('defaultImageFile')?.click()}
                          >
                            <Upload className="w-3.5 h-3.5" /> Upload Image
                          </button>
                          <input
                            type="file"
                            id="defaultImageFile"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageFile(e, setImage)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover Image */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Card Hover Image (Optional)</label>
                    <div className="flex gap-4 items-start">
                      <div className="w-24 h-24 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center p-2 overflow-hidden flex-none">
                        {hoverImage ? (
                          <img src={hoverImage} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" />
                        ) : (
                          <Upload className="w-6 h-6 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          value={hoverImage}
                          onChange={(e) => setHoverImage(e.target.value)}
                          placeholder="Paste hover image URL here..."
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-500"
                        />
                        <div>
                          <button
                            type="button"
                            className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                            onClick={() => document.getElementById('hoverImageFile')?.click()}
                          >
                            <Upload className="w-3.5 h-3.5" /> Upload Image
                          </button>
                          <input
                            type="file"
                            id="hoverImageFile"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageFile(e, setHoverImage)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits (Dynamic Inputs) */}
              <div className="border-t border-gray-100 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Key Benefits</h3>
                  <button
                    type="button"
                    onClick={() => setBenefits([...benefits, ''])}
                    className="flex items-center gap-1 text-xs text-blue-600 hover:underline font-semibold"
                  >
                    + Add Benefit
                  </button>
                </div>
                <div className="space-y-3">
                  {benefits.map((b, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <span className="text-xs text-gray-400 w-5">{i + 1}.</span>
                      <input
                        type="text"
                        value={b}
                        onChange={(e) => {
                          const newB = [...benefits];
                          newB[i] = e.target.value;
                          setBenefits(newB);
                        }}
                        placeholder="e.g. Reduces patchiness and uneven beard areas"
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                      />
                      {benefits.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setBenefits(benefits.filter((_, idx) => idx !== i))}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Ingredients (Dynamic Inputs) */}
              <div className="border-t border-gray-100 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900">Key Ingredients</h3>
                  <button
                    type="button"
                    onClick={() => setIngredients([...ingredients, { name: '', desc: '', image: '' }])}
                    className="flex items-center gap-1 text-xs text-blue-600 hover:underline font-semibold"
                  >
                    + Add Ingredient
                  </button>
                </div>
                <div className="space-y-6">
                  {ingredients.map((ing, i) => (
                    <div key={i} className="relative bg-gray-50/50 border border-gray-100 rounded-2xl p-4 space-y-4">
                      {/* Close button */}
                      {ingredients.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setIngredients(ingredients.filter((_, idx) => idx !== i))}
                          className="absolute top-2 right-2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg z-10"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Ingredient Name */}
                        <div className="sm:col-span-1">
                          <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Ingredient Name</label>
                          <input
                            type="text"
                            value={ing.name}
                            onChange={(e) => {
                              const newIng = [...ingredients];
                              newIng[i] = { ...newIng[i], name: e.target.value };
                              setIngredients(newIng);
                            }}
                            placeholder="e.g. Castor Oil"
                            className="w-full border border-gray-200 bg-white rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                          />
                        </div>

                        {/* Ingredient Purpose */}
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Benefit / Description</label>
                          <input
                            type="text"
                            value={ing.desc}
                            onChange={(e) => {
                              const newIng = [...ingredients];
                              newIng[i] = { ...newIng[i], desc: e.target.value };
                              setIngredients(newIng);
                            }}
                            placeholder="e.g. Follicle stimulation & beard density"
                            className="w-full border border-gray-200 bg-white rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      {/* Ingredient Image Upload */}
                      <div>
                        <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Ingredient Image</label>
                        <div className="flex gap-3 items-center">
                          <div className="w-12 h-12 rounded-full bg-white border border-gray-100 overflow-hidden flex items-center justify-center p-1 flex-none">
                            {ing.image ? (
                              <img src={ing.image} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <Upload className="w-4 h-4 text-gray-300" />
                            )}
                          </div>
                          <input
                            type="text"
                            value={ing.image}
                            onChange={(e) => {
                              const newIng = [...ingredients];
                              newIng[i] = { ...newIng[i], image: e.target.value };
                              setIngredients(newIng);
                            }}
                            placeholder="Paste ingredient image URL here..."
                            className="flex-1 border border-gray-200 bg-white rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-500"
                          />
                          <div>
                            <button
                              type="button"
                              className="flex items-center gap-1.5 border border-gray-200 bg-white rounded-lg px-2.5 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                              onClick={() => document.getElementById(`ingImageFile_${i}`)?.click()}
                            >
                              <Upload className="w-3 h-3" /> Upload
                            </button>
                            <input
                              type="file"
                              id={`ingImageFile_${i}`}
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleIngredientImageFile(e, i)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </form>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 flex-none bg-gray-50">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-5 py-2.5 border border-gray-200 text-gray-600 hover:bg-gray-100 rounded-xl text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!name.trim()}
                className="flex items-center gap-1.5 bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Check className="w-4 h-4" />
                {editingId !== null ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
