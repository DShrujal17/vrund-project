import { useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Upload, Link2, X, Check, Layers } from 'lucide-react';
import { useEditMode } from '../context/EditModeContext';
import { useProducts, type Product } from '../context/ProductContext';

interface Props {
  productId: number;
  field: 'image' | 'hoverImage' | 'images' | 'ingredients';
  index?: number;
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  wrapperClassName?: string;
  wrapperStyle?: React.CSSProperties;
  defaultSrc?: string;
  isAbsolute?: boolean;
  /** If provided, card hover editing is supported */
  hoverField?: 'hoverImage';
  hoverSrc?: string;
}

export default function EditableProductImage({
  productId,
  field,
  index,
  src,
  alt = '',
  className = '',
  style,
  wrapperClassName = '',
  wrapperStyle,
  defaultSrc,
  isAbsolute = false,
  hoverField,
  hoverSrc,
}: Props) {
  const { isEditMode } = useEditMode();
  const { products, updateProduct } = useProducts();
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'default' | 'hover'>('default');
  const [urlMode, setUrlMode] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const fileRef = useRef<HTMLInputElement>(null);
  const fileHoverRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const product = products.find(p => p.id === productId);
  const displaySrc = src || defaultSrc || '';

  if (!isEditMode || !product) {
    return <img src={displaySrc} alt={alt} className={className} style={style} />;
  }

  const openEdit = (e: React.MouseEvent, tab?: 'default' | 'hover') => {
    e.stopPropagation();
    e.preventDefault();
    const t = tab || 'default';
    setUrlDraft(t === 'hover' ? (hoverSrc || '') : src);
    setUrlMode(false);
    setActiveTab(t);
    const rect = (e.currentTarget as HTMLElement).closest('[data-editable-anchor]')?.getBoundingClientRect()
      || (e.currentTarget as HTMLElement).getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow > 360 ? rect.bottom + 8 : Math.max(8, rect.top - 370);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - 340));
    setPos({ top, left });
    setEditing(true);
  };

  const handleUpdateImage = (newSrc: string, targetTab: 'default' | 'hover') => {
    if (targetTab === 'hover' && hoverField) {
      updateProduct(productId, { hoverImage: newSrc });
    } else {
      if (field === 'images' && index !== undefined) {
        const newImages = [...(product.images || [])];
        newImages[index] = newSrc;
        // If it's the primary image, sync the main thumbnail
        const updates: Partial<Product> = { images: newImages };
        if (index === 0) updates.image = newSrc;
        updateProduct(productId, updates);
      } else if (field === 'ingredients' && index !== undefined) {
        const newIng = [...(product.ingredients || [])];
        if (newIng[index]) {
          newIng[index] = { ...newIng[index], image: newSrc };
          updateProduct(productId, { ingredients: newIng });
        }
      } else {
        updateProduct(productId, { [field]: newSrc } as Partial<Product>);
      }
    }
    setEditing(false);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>, targetTab: 'default' | 'hover') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      handleUpdateImage(result, targetTab);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const saveUrl = () => {
    handleUpdateImage(urlDraft, activeTab);
  };

  const currentTabSrc = activeTab === 'hover' && hoverSrc ? hoverSrc : displaySrc;

  // Dual card image mode: render separate buttons for Rest vs Hover variants
  if (hoverField) {
    return (
      <>
        <div
          data-editable-anchor
          className={`${isAbsolute ? 'absolute inset-0' : 'relative'} ${wrapperClassName}`}
          style={wrapperStyle}
        >
          <img src={displaySrc} alt={alt} className={className} style={style} />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-blue-500/20 rounded pointer-events-none">
            <button
              className="pointer-events-auto flex items-center gap-1.5 bg-blue-600 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg hover:bg-blue-700 transition-colors active:scale-95"
              onClick={(e) => openEdit(e, 'default')}
            >
              <Camera className="w-3 h-3" />
              Rest Image
            </button>
            <button
              className="pointer-events-auto flex items-center gap-1.5 bg-emerald-600 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg hover:bg-emerald-700 transition-colors active:scale-95"
              onClick={(e) => openEdit(e, 'hover')}
            >
              <Layers className="w-3 h-3" />
              Hover Image
            </button>
          </div>
        </div>

        {editing && createPortal(
          <>
            <div className="fixed inset-0 z-[99998]" onClick={() => setEditing(false)} />
            <div
              ref={popupRef}
              className="fixed z-[99999] bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-80 font-sans"
              style={{ top: pos.top, left: pos.left }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${activeTab === 'default' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                  <p className="text-xs font-semibold text-gray-700">
                    {activeTab === 'default' ? 'Edit Default Image' : 'Edit Hover Image'}
                  </p>
                </div>
                <button onClick={() => setEditing(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-1 mb-3 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => { setActiveTab('default'); setUrlDraft(src); setUrlMode(false); }}
                  className={`flex-1 text-xs font-medium py-1.5 rounded-lg transition-all ${
                    activeTab === 'default' ? 'bg-blue-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Rest
                </button>
                <button
                  onClick={() => { setActiveTab('hover'); setUrlDraft(hoverSrc || ''); setUrlMode(false); }}
                  className={`flex-1 text-xs font-medium py-1.5 rounded-lg transition-all ${
                    activeTab === 'hover' ? 'bg-emerald-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Hover
                </button>
              </div>

              <p className="text-[10px] text-gray-400 mb-2">
                {activeTab === 'default' ? '📦 Shown in shop grid at rest.' : '✨ Shown when user hovers the card.'}
              </p>

              {currentTabSrc && (
                <div className="rounded-xl overflow-hidden mb-3 bg-gray-50 flex items-center justify-center p-2" style={{ aspectRatio: '4/3' }}>
                  <img src={currentTabSrc} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" />
                </div>
              )}

              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => {
                    if (activeTab === 'hover') fileHoverRef.current?.click();
                    else fileRef.current?.click();
                  }}
                  className={`flex-1 flex items-center justify-center gap-1.5 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors ${
                    activeTab === 'default' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-emerald-500 hover:bg-emerald-600'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" /> Upload File
                </button>
                <button
                  onClick={() => setUrlMode((v) => !v)}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl transition-colors border text-gray-600 border-gray-200 hover:bg-gray-50"
                >
                  <Link2 className="w-3.5 h-3.5" /> URL
                </button>
              </div>
              {urlMode && (
                <div className="space-y-2">
                  <input
                    autoFocus
                    type="text"
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    placeholder="Image URL..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50"
                  />
                  <button onClick={saveUrl} className="w-full flex items-center justify-center gap-1.5 bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-blue-600 transition-colors">
                    <Check className="w-3.5 h-3.5" /> Save URL
                  </button>
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, 'default')} />
              <input ref={fileHoverRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, 'hover')} />
            </div>
          </>,
          document.body,
        )}
      </>
    );
  }

  // Single product image edit mode
  return (
    <>
      <div
        data-editable-anchor
        className={`${isAbsolute ? 'absolute inset-0' : 'relative'} group cursor-pointer ${wrapperClassName}`}
        style={wrapperStyle}
        onClick={openEdit}
      >
        <img src={displaySrc} alt={alt} className={className} style={style} />
        <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 transition-colors flex items-center justify-center rounded pointer-events-none">
          <div className="opacity-0 group-hover:opacity-100 bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg transition-opacity">
            <Camera className="w-3.5 h-3.5" />
            Change Image
          </div>
        </div>
      </div>

      {editing && createPortal(
        <>
          <div className="fixed inset-0 z-[99998]" onClick={() => setEditing(false)} />
          <div
            ref={popupRef}
            className="fixed z-[99999] bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-80 font-sans"
            style={{ top: pos.top, left: pos.left }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-gray-700">Change Image</p>
              <button onClick={() => setEditing(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {displaySrc && (
              <div className="rounded-xl overflow-hidden mb-3 bg-gray-50 p-2 flex items-center justify-center" style={{ aspectRatio: '16/8' }}>
                <img src={displaySrc} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" />
              </div>
            )}

            <div className="flex gap-2 mb-3">
              <button
                onClick={() => fileRef.current?.click()}
                className="flex-1 flex items-center justify-center gap-1.5 bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-blue-600 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" /> Upload File
              </button>
              <button
                onClick={() => setUrlMode((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl transition-colors border text-gray-600 border-gray-200 hover:bg-gray-50"
              >
                <Link2 className="w-3.5 h-3.5" /> URL
              </button>
            </div>
            {urlMode && (
              <div className="space-y-2">
                <input
                  autoFocus
                  type="text"
                  value={urlDraft}
                  onChange={(e) => setUrlDraft(e.target.value)}
                  placeholder="Image URL..."
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50"
                />
                <button onClick={saveUrl} className="w-full flex items-center justify-center gap-1.5 bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-blue-600 transition-colors">
                  <Check className="w-3.5 h-3.5" /> Save URL
                </button>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, 'default')} />
          </div>
        </>,
        document.body,
      )}
    </>
  );
}
