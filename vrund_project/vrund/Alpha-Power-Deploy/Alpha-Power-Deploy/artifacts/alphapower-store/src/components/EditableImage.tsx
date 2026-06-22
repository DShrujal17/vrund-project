import { useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Upload, Link2, X, Check, Layers } from 'lucide-react';
import { useEditMode } from '../context/EditModeContext';
import { useContent, type SiteContent } from '../context/ContentContext';

interface Props {
  section: keyof SiteContent;
  field: string;
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  wrapperClassName?: string;
  wrapperStyle?: React.CSSProperties;
  defaultSrc?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  isAbsolute?: boolean;
  /** If provided, this image also has a hover variant stored in this field. Admin can edit both. */
  hoverField?: string;
  /** Current hover image src (used when hoverField is set) */
  hoverSrc?: string;
}

export default function EditableImage({
  section,
  field,
  src,
  alt = '',
  className = '',
  style,
  wrapperClassName = '',
  wrapperStyle,
  defaultSrc,
  loading,
  fetchPriority,
  isAbsolute = false,
  hoverField,
  hoverSrc,
}: Props) {
  const { isEditMode } = useEditMode();
  const { updateSection, saveContent } = useContent();
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'default' | 'hover'>('default');
  const [urlMode, setUrlMode] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');
  const [pos, setPos] = useState({ top: 0, left: 0, right: 0 });
  const fileRef = useRef<HTMLInputElement>(null);
  const fileHoverRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const displaySrc = src || defaultSrc || '';

  if (!isEditMode) {
    return (
      <img
        src={displaySrc}
        alt={alt}
        className={className}
        style={style}
        loading={loading}
        {...(fetchPriority ? { fetchPriority } : {})}
      />
    );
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
    // Position popup: prefer below element, fallback to above
    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow > 360 ? rect.bottom + 8 : Math.max(8, rect.top - 370);
    // Prefer aligning to the right edge of element but keep in viewport
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - 340));
    setPos({ top, left, right: 0 });
    setEditing(true);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>, targetField: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      updateSection(section, { [targetField]: result } as Partial<SiteContent[typeof section]>);
      saveContent();
      setEditing(false);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const saveUrl = () => {
    const targetField = activeTab === 'hover' && hoverField ? hoverField : field;
    updateSection(section, { [targetField]: urlDraft } as Partial<SiteContent[typeof section]>);
    saveContent();
    setEditing(false);
  };

  const currentTabSrc = activeTab === 'hover' && hoverSrc ? hoverSrc : displaySrc;

  // Dual-image: render two stacked "choose image" buttons instead of one
  if (hoverField) {
    return (
      <>
        {/* Dual-image wrapper: show image + two persistent edit buttons */}
        <div
          data-editable-anchor
          className={`${isAbsolute ? 'absolute inset-0' : 'relative'} ${wrapperClassName}`}
          style={wrapperStyle}
        >
          <img
            src={displaySrc}
            alt={alt}
            className={className}
            style={style}
            loading={loading}
            {...(fetchPriority ? { fetchPriority } : {})}
          />
          {/* Persistent dual-edit overlay — always visible in edit mode */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-blue-500/20 rounded pointer-events-none">
            <button
              className="pointer-events-auto flex items-center gap-1.5 bg-blue-600 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg hover:bg-blue-700 transition-colors active:scale-95"
              onClick={(e) => openEdit(e, 'default')}
            >
              <Camera className="w-3 h-3" />
              Default Image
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
            {/* Transparent backdrop — click to close */}
            <div
              className="fixed inset-0 z-[99998]"
              onClick={() => setEditing(false)}
            />
            {/* Popup panel */}
            <div
              ref={popupRef}
              className="fixed z-[99999] bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-80"
              style={{ top: pos.top, left: pos.left }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {activeTab === 'default'
                    ? <span className="w-2 h-2 rounded-full bg-blue-500" />
                    : <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  }
                  <p className="text-xs font-semibold text-gray-700">
                    {activeTab === 'default' ? 'Edit Default Image' : 'Edit Hover Image'}
                  </p>
                </div>
                <button onClick={() => setEditing(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tab switcher */}
              <div className="flex gap-1 mb-3 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => { setActiveTab('default'); setUrlDraft(src); setUrlMode(false); }}
                  className={`flex-1 text-xs font-medium py-1.5 rounded-lg transition-all ${
                    activeTab === 'default' ? 'bg-blue-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Default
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
                {activeTab === 'default' ? '📦 Shown by default (at rest).' : '✨ Shown when user hovers the card.'}
              </p>

              {currentTabSrc && (
                <div className="rounded-xl overflow-hidden mb-3 bg-gray-50 flex items-center justify-center" style={{ aspectRatio: '4/3' }}>
                  <img src={currentTabSrc} alt="" className="max-h-full max-w-full object-contain" onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0.3'; }} />
                </div>
              )}

              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => {
                    if (activeTab === 'hover') fileHoverRef.current?.click();
                    else fileRef.current?.click();
                  }}
                  className={`flex-1 flex items-center justify-center gap-1.5 text-white text-xs font-semibold py-2.5 rounded-xl hover:opacity-90 transition-colors ${
                    activeTab === 'default' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-emerald-500 hover:bg-emerald-600'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" /> Upload File
                </button>
                <button
                  onClick={() => setUrlMode((v) => !v)}
                  className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl transition-colors border ${
                    urlMode ? 'bg-blue-50 text-blue-600 border-blue-200' : 'text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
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
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveUrl();
                      if (e.key === 'Escape') setEditing(false);
                    }}
                    placeholder="https://... or /path/to/image.png"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50"
                  />
                  <button
                    onClick={saveUrl}
                    className="w-full flex items-center justify-center gap-1.5 bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-blue-600 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" /> Save URL
                  </button>
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, field)} />
              <input ref={fileHoverRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, hoverField!)} />
            </div>
          </>,
          document.body,
        )}
      </>
    );
  }

  // Single image (standard) edit mode
  return (
    <>
      <div
        data-editable-anchor
        className={`${isAbsolute ? 'absolute inset-0' : 'relative'} group cursor-pointer ${wrapperClassName}`}
        style={wrapperStyle}
        onClick={openEdit}
      >
        <img
          src={displaySrc}
          alt={alt}
          className={className}
          style={style}
          loading={loading}
          {...(fetchPriority ? { fetchPriority } : {})}
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 transition-colors flex items-center justify-center rounded pointer-events-none">
          <div className="opacity-0 group-hover:opacity-100 bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg transition-opacity">
            <Camera className="w-3.5 h-3.5" />
            Change Image
          </div>
        </div>
      </div>

      {editing && createPortal(
        <>
          {/* Transparent backdrop */}
          <div
            className="fixed inset-0 z-[99998]"
            onClick={() => setEditing(false)}
          />
          {/* Popup */}
          <div
            ref={popupRef}
            className="fixed z-[99999] bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-80"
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
              <div className="rounded-xl overflow-hidden mb-3 bg-gray-50" style={{ aspectRatio: '16/8' }}>
                <img src={displaySrc} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0.3'; }} />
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
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl transition-colors border ${
                  urlMode ? 'bg-blue-50 text-blue-600 border-blue-200' : 'text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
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
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveUrl();
                    if (e.key === 'Escape') setEditing(false);
                  }}
                  placeholder="https://... or /path/to/image.png"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50"
                />
                <button
                  onClick={saveUrl}
                  className="w-full flex items-center justify-center gap-1.5 bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-blue-600 transition-colors"
                >
                  <Check className="w-3.5 h-3.5" /> Save URL
                </button>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, field)} />
          </div>
        </>,
        document.body,
      )}
    </>
  );
}
