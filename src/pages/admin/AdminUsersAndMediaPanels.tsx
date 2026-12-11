import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Image as ImageIcon,
  Plus,
  Shield,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { isValidAdminEmail, isValidAdminPassword } from '../../utils/validation';

const inputClass =
  'w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#642D92]/25 text-xs sm:text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]';

function formatBytes(bytes: number): string {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const AdminMediaPanel: React.FC = () => {
  const { mediaAssets, uploadMediaImage, deleteMediaImage } = useCms();
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedUrl, setCopiedUrl] = useState('');

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setErrorMsg('');
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        await uploadMediaImage(file);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to upload image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(''), 2000);
    } catch {
      setCopiedUrl(url);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">Media Library</h2>
          <p className="text-xs text-[#433262]">
            Upload JPEG, PNG, or WebP images from your device gallery to use across pages and projects.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer shrink-0">
          <Upload className="w-4 h-4" aria-hidden="true" />
          <span>{uploading ? 'Uploading...' : 'Upload Images'}</span>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      {mediaAssets.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 text-center space-y-3">
          <ImageIcon className="w-8 h-8 text-[#642D92] mx-auto" aria-hidden="true" />
          <p className="text-sm font-semibold text-[#160535]">No uploaded images yet</p>
          <p className="text-xs text-[#433262]">
            Upload photos from your computer or phone gallery to reuse them anywhere on the site.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mediaAssets.map((asset) => (
            <div
              key={asset.filename}
              className="rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-[16/10] bg-white border-b border-[#642D92]/12 overflow-hidden">
                <img
                  src={asset.url}
                  alt={asset.filename}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3.5 space-y-2.5">
                <div>
                  <p className="text-xs font-semibold text-[#160535] truncate">{asset.filename}</p>
                  <p className="text-[11px] text-[#635285]">{formatBytes(asset.sizeBytes)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(asset.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#642D92]/25 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
                  >
                    {copiedUrl === asset.url ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#642D92]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${asset.filename}`}
                    onClick={() => deleteMediaImage(asset.filename)}
                    className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const AdminUsersPanel: React.FC = () => {
  const { user, adminAccounts, addAdminUser, deleteAdminUser } = useCms();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'editor'>('admin');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const normalized = email.trim().toLowerCase();
    if (!isValidAdminEmail(normalized)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!isValidAdminPassword(password)) {
      setErrorMsg('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await addAdminUser(normalized, password, role);
      setSuccessMsg(`Access granted for ${normalized}.`);
      setEmail('');
      setPassword('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save admin account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#160535]">Admin Accounts</h2>
        <p className="text-xs text-[#433262]">
          Grant administrator or editor access to additional email addresses and passwords.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-[#160535]">
          <UserPlus className="w-4 h-4 text-[#642D92]" aria-hidden="true" />
          <span>Add or Update Admin User</span>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="p-3 rounded-lg bg-white border border-[#642D92]/25 text-xs font-medium text-[#642D92] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="teammate@brandlineit.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">
              Password (min 8 chars)
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Assign secure password"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'admin' | 'editor')}
              className={inputClass}
            >
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{submitting ? 'Saving...' : 'Save Admin User'}</span>
        </button>
      </form>

      <div className="space-y-3">
        {adminAccounts.map((acc) => {
          const isCurrentUser = acc.email.toLowerCase() === user?.email.toLowerCase();
          return (
            <div
              key={acc.id}
              className="p-4 sm:p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg brand-gradient text-white flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#160535] truncate">
                    {acc.email} {isCurrentUser ? '(You)' : ''}
                  </p>
                  <p className="text-xs text-[#635285]">
                    Role: <span className="font-semibold text-[#642D92] capitalize">{acc.role}</span>
                    {acc.isPrimary ? ' · Primary Owner' : ''}
                  </p>
                </div>
              </div>
              {!acc.isPrimary && !isCurrentUser && (
                <button
                  type="button"
                  aria-label={`Remove ${acc.email}`}
                  onClick={() => deleteAdminUser(acc.id)}
                  className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
