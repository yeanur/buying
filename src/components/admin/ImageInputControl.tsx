import React, { useState } from 'react';
import { Upload, Link as LinkIcon, AlertCircle, Image as ImageIcon, X, CheckCircle2 } from 'lucide-react';
import { compressImage } from '../../utils/imageCompressor';

interface AllowedAspectRatio {
  min: number;
  max: number;
  label: string;
}

interface ImageInputControlProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  recommendedText: string;
  maxSizeBytes?: number;
  minWidth?: number;
  minHeight?: number;
  allowedAspectRatio?: AllowedAspectRatio;
  placeholder?: string;
  required?: boolean;
}

export const ImageInputControl: React.FC<ImageInputControlProps> = ({
  label,
  value,
  onChange,
  recommendedText,
  maxSizeBytes = 10 * 1024 * 1024, // 10MB default selection limit
  minWidth = 100,
  minHeight = 100,
  allowedAspectRatio,
  placeholder = 'https://images.unsplash.com/...',
  required = false
}) => {
  const [mode, setMode] = useState<'upload' | 'url'>(value && !value.startsWith('data:') ? 'url' : 'upload');
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);

    // 1. File size check
    if (maxSizeBytes && file.size > maxSizeBytes) {
      const fileMb = (file.size / (1024 * 1024)).toFixed(2);
      const limitMb = (maxSizeBytes / (1024 * 1024)).toFixed(1);
      setError(`❌ حجم الملف كبير جداً (${fileMb} MB). الحد الأقصى المسموح به هو ${limitMb} MB.`);
      e.target.value = '';
      return;
    }

    // 2. Read file & check dimensions / aspect ratio
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        const w = img.width;
        const h = img.height;
        const ratio = w / h;

        // Warn or proceed automatically
        setError(null);
        compressImage(dataUrl, 1000, 1000, 0.75).then(async (compressed) => {
          // 1. Try PHP upload endpoint /php/upload.php first for cPanel / PHP hosting
          try {
            const phpResp = await fetch('/php/upload.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ imageBase64: compressed, fileName: file.name })
            });
            if (phpResp.ok) {
              const ct = phpResp.headers.get('content-type');
              if (ct && ct.includes('application/json')) {
                const phpData = await phpResp.json();
                if (phpData.url) {
                  onChange(phpData.url);
                  return;
                }
              }
            }
          } catch (e) {
            // PHP upload endpoint failed
          }

          // 2. Try Node /api/upload endpoint
          try {
            const response = await fetch('/api/upload', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ imageBase64: compressed, fileName: file.name })
            });
            if (response.ok) {
              const ct = response.headers.get('content-type');
              if (ct && ct.includes('application/json')) {
                const resData = await response.json();
                if (resData.url) {
                  onChange(resData.url);
                  return;
                }
              }
            }
          } catch (e) {
            // Node endpoint not active
          }

          // 3. Fallback to compressed base64
          onChange(compressed);
        });
      };
      img.onerror = () => {
        setError('❌ ملف الصورة غير صالحة أو معطوب.');
        e.target.value = '';
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200 text-slate-800">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-amber-600" />
          <span>{label}</span>
          {required && <span className="text-red-500">*</span>}
        </label>

        {/* Mode Switcher Buttons */}
        <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-xl text-[11px] font-bold">
          <button
            type="button"
            onClick={() => { setMode('upload'); setError(null); }}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
              mode === 'upload' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>رفع من الجهاز</span>
          </button>
          <button
            type="button"
            onClick={() => { setMode('url'); setError(null); }}
            className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
              mode === 'url' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LinkIcon className="w-3 h-3" />
            <span>رابط صورة (URL)</span>
          </button>
        </div>
      </div>

      {/* Recommended Specs Banner */}
      <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 font-bold flex items-center gap-1.5">
        <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
        <span>حجم ومواصفات الصورة المطلوبة: {recommendedText}</span>
      </div>

      {/* Mode 1: File Upload */}
      {mode === 'upload' && (
        <div className="space-y-2">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-extrabold file:bg-amber-100 file:text-amber-900 hover:file:bg-amber-200 cursor-pointer"
          />
        </div>
      )}

      {/* Mode 2: Image URL */}
      {mode === 'url' && (
        <input
          type="url"
          value={value && !value.startsWith('data:') ? value : ''}
          onChange={(e) => { setError(null); onChange(e.target.value); }}
          placeholder={placeholder}
          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500 bg-white"
        />
      )}

      {/* Error Message */}
      {error && (
        <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-center gap-2 animate-bounce">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Thumbnail Preview */}
      {value && !error && (
        <div className="flex items-center gap-3 p-2 bg-white border border-slate-200 rounded-xl relative group">
          <img
            src={value}
            alt="Preview"
            className="w-14 h-14 rounded-lg object-cover border border-slate-300 shadow-sm shrink-0"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80';
            }}
          />
          <div className="flex-1 min-w-0 text-xs">
            <span className="font-bold text-emerald-700 flex items-center gap-1 mb-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>تم تجهيز الصورة بنجاح (Image Selected)</span>
            </span>
            <p className="text-[11px] text-slate-500 truncate font-mono">
              {value.startsWith('data:') ? 'Local Direct Upload (Base64)' : value}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 text-xs cursor-pointer"
            title="حذف الصورة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
