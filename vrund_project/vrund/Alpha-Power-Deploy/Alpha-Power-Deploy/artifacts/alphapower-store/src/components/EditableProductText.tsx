import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Check, X } from 'lucide-react';
import { useEditMode } from '../context/EditModeContext';
import { useProducts, type Product } from '../context/ProductContext';

interface Props {
  productId: number;
  field: keyof Product;
  index?: number;
  subfield?: 'name' | 'desc';
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  multiline?: boolean;
  children: React.ReactNode;
}

export default function EditableProductText({
  productId,
  field,
  index,
  subfield,
  className = '',
  as: Tag = 'span',
  multiline = false,
  children,
}: Props) {
  const { isEditMode } = useEditMode();
  const { products, updateProduct } = useProducts();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const wrapperRef = useRef<HTMLElement>(null);

  const product = products.find(p => p.id === productId);

  if (!isEditMode || !product) {
    const C = Tag as React.ElementType;
    return <C className={className}>{children}</C>;
  }

  const openEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setDraft(String(children ?? ''));
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const top = Math.min(rect.bottom + 8, window.innerHeight - 240);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - 328));
    setPos({ top, left });
    setEditing(true);
  };

  const save = () => {
    if (field === 'price') {
      const parsed = parseFloat(draft);
      if (!isNaN(parsed)) {
        updateProduct(productId, { price: parsed });
      }
    } else if (field === 'originalPrice') {
      const parsed = parseFloat(draft);
      if (draft.trim() === '') {
        updateProduct(productId, { originalPrice: null });
      } else if (!isNaN(parsed)) {
        updateProduct(productId, { originalPrice: parsed });
      }
    } else if (field === 'benefits' && index !== undefined) {
      const newBenefits = [...(product.benefits || [])];
      newBenefits[index] = draft;
      updateProduct(productId, { benefits: newBenefits });
    } else if (field === 'ingredients' && index !== undefined && subfield) {
      const newIng = [...(product.ingredients || [])];
      if (newIng[index]) {
        newIng[index] = { ...newIng[index], [subfield]: draft };
        updateProduct(productId, { ingredients: newIng });
      }
    } else {
      updateProduct(productId, { [field]: draft } as Partial<Product>);
    }
    setEditing(false);
  };

  const cancel = () => setEditing(false);
  const C = Tag as React.ElementType;

  return (
    <>
      <C
        ref={wrapperRef as React.RefObject<HTMLElement>}
        className={`relative group cursor-pointer rounded transition-all outline outline-0 hover:outline-2 hover:outline-blue-400 hover:outline-offset-[3px] ${className}`}
        onClick={openEdit}
      >
        {children}
        <span
          className="pointer-events-none absolute -top-6 left-0 bg-blue-500 text-white text-[9px] px-2 py-0.5 rounded font-sans font-medium opacity-0 group-hover:opacity-100 whitespace-nowrap z-[9999] shadow-sm"
          style={{ fontStyle: 'normal', fontFamily: 'system-ui, sans-serif' }}
        >
          ✏ Edit {String(field)}
        </span>
      </C>

      {editing &&
        createPortal(
          <div className="fixed inset-0 z-[99999]" style={{ pointerEvents: 'auto' }} onMouseDown={cancel}>
            <div
              className="absolute bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-80 font-sans"
              style={{ top: pos.top, left: pos.left }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <p className="text-[11px] font-semibold text-gray-400 mb-2 truncate uppercase tracking-wider">
                Product {product.name.substring(0, 15)}... › {String(field)}{index !== undefined ? ` [${index}]` : ''}
              </p>
              {multiline ? (
                <textarea
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={4}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-none bg-gray-50 focus:bg-white transition-all"
                />
              ) : (
                <input
                  autoFocus
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') save();
                    if (e.key === 'Escape') cancel();
                  }}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50 focus:bg-white transition-all"
                />
              )}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={save}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-blue-600 transition-colors"
                >
                  <Check className="w-3.5 h-3.5" /> Save
                </button>
                <button
                  onClick={cancel}
                  className="flex items-center gap-1 bg-gray-100 text-gray-600 text-xs font-medium px-3 py-2 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
