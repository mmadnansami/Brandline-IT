import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, Upload } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

const inputClass =
  'w-full px-3.5 py-2 rounded-lg bg-white border border-[#642D92]/25 text-xs sm:text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]';

export const ImageUploader: React.FC<{
  label: string;
  value: string;
  onChange: (url: string) => void;
}> = ({ label, value, onChange }) => {
  const { uploadMediaImage, mediaAssets } = useCms();
  const [uploading, setUploading] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const [err, setErr] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const url = await uploadMediaImage(file);
      onChange(url);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Upload request failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#160535]">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or https://..."
          className={inputClass}
        />
        <label className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#642D92]/35 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer">
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFile}
            className="hidden"
          />
        </label>
        {mediaAssets.length > 0 && (
          <button
            type="button"
            onClick={() => setShowLibrary((prev) => !prev)}
            className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#642D92]/25 bg-[#F3ECFF] text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showLibrary ? 'Hide Library' : 'Library'}</span>
          </button>
        )}
      </div>

      {value && (
        <div className="flex items-center gap-3 pt-1">
          <img
            src={value}
            alt={label}
            className="w-14 h-10 object-cover rounded-md border border-[#642D92]/20 bg-white"
          />
          <span className="text-[11px] text-[#635285] truncate">{value}</span>
        </div>
      )}

      {showLibrary && mediaAssets.length > 0 && (
        <div className="p-3 rounded-xl bg-white border border-[#642D92]/20 grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto">
          {mediaAssets.map((asset) => (
            <button
              key={asset.filename}
              type="button"
              onClick={() => {
                onChange(asset.url);
                setShowLibrary(false);
              }}
              className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-[#642D92]/20 hover:border-[#642D92] cursor-pointer"
              title={asset.filename}
            >
              <img src={asset.url} alt={asset.filename} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {err && <p className="text-xs text-red-700 font-medium">{err}</p>}
    </div>
  );
};

export const GalleryUrlsEditor: React.FC<{
  label: string;
  urls: string[];
  onChange: (urls: string[]) => void;
}> = ({ label, urls, onChange }) => {
  const { uploadMediaImage } = useCms();
  const [uploading, setUploading] = useState(false);
  const [manualUrl, setManualUrl] = useState('');
  const [err, setErr] = useState('');

  const handleUploadMultiple = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setErr('');
    setUploading(true);
    try {
      const added: string[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadMediaImage(file);
        added.push(url);
      }
      onChange([...urls, ...added]);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Gallery upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddManual = () => {
    const trimmed = manualUrl.trim();
    if (!trimmed) return;
    onChange([...urls, trimmed]);
    setManualUrl('');
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-[#160535]">{label}</label>
        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#642D92]/35 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer">
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{uploading ? 'Uploading...' : 'Add Gallery Photos'}</span>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUploadMultiple}
            className="hidden"
          />
        </label>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={manualUrl}
          onChange={(e) => setManualUrl(e.target.value)}
          placeholder="Or paste image URL and click Add"
          className={inputClass}
        />
        <button
          type="button"
          onClick={handleAddManual}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#642D92]/30 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>

      {err && <p className="text-xs text-red-700 font-medium">{err}</p>}

      {urls.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {urls.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="relative rounded-lg overflow-hidden border border-[#642D92]/20 bg-white aspect-[4/3]"
            >
              <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
              <button
                type="button"
                aria-label={`Remove gallery image ${idx + 1}`}
                onClick={() => onChange(urls.filter((_, i) => i !== idx))}
                className="absolute top-1.5 right-1.5 p-1 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
