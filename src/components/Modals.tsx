import React, { useState } from 'react';
import { Check, Download, Upload, X } from 'lucide-react';
import { APP_COLORS, AffinityApp, CategoryCardItem } from '../data/catalog';
import { CategoryVisual } from './CategoryVisual';

interface AssetModalProps {
  asset: CategoryCardItem | null;
  onClose: () => void;
}

export function AssetPreviewModal({ asset, onClose }: AssetModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  if (!asset) return null;

  const handleDownload = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0b0d]/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl border-[1.5px] border-[#f8f7f4] bg-[#0b0b0d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-[#f8f7f4] px-6 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#d4ff00]">
              {asset.searchCategory} · {asset.count} assets · Commercial License
            </p>
            <h3 className="mt-1 truncate font-display text-xl font-extrabold uppercase tracking-tight text-[#f8f7f4]">
              {asset.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="border border-[#f8f7f4]/20 p-2 text-[#f8f7f4]/70 hover:border-[#f8f7f4] hover:text-[#f8f7f4] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden border-b-[1.5px] border-[#f8f7f4] bg-[#0b0b0d]">
          <CategoryVisual
            title={asset.title}
            imageSrc={asset.imageSrc}
            visualVariant={asset.visualVariant}
          />
        </div>

        <div className="space-y-5 p-6">
          <p className="text-sm leading-relaxed text-[#f8f7f4]/75">{asset.description}</p>

          <div className="grid grid-cols-2 gap-4 border-y border-[#f8f7f4]/15 py-4 text-xs sm:grid-cols-4">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f7f4]/50">
                Formats
              </span>
              <span className="mt-1 block font-mono font-bold text-[#f8f7f4]">
                {asset.formats}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f7f4]/50">
                Spec
              </span>
              <span className="mt-1 block font-medium text-[#f8f7f4]">{asset.dpiOrSpec}</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f7f4]/50">
                Size
              </span>
              <span className="mt-1 block font-mono font-bold text-[#f8f7f4] tabular-nums">
                {asset.fileSize}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#f8f7f4]/50">
                Downloads
              </span>
              <span className="mt-1 block font-mono font-bold text-[#f8f7f4] tabular-nums">
                {asset.downloads}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#f8f7f4]/65">
              {asset.apps.map((app) => (
                <span key={app} className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase text-[#f8f7f4]">
                  <span
                    className="h-2 w-2"
                    style={{ backgroundColor: APP_COLORS[app] }}
                    aria-hidden="true"
                  />
                  {app}
                </span>
              ))}
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px]">By {asset.author}</span>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-[#d4ff00] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0b0b0d] transition-colors hover:bg-[#e5ff54] cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Queued ({asset.fileSize})
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Free Pack
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SubmitAssetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubmitAssetModal({ isOpen, onClose }: SubmitAssetModalProps) {
  const [title, setTitle] = useState('');
  const [handle, setHandle] = useState('');
  const [category, setCategory] = useState('Scripts');
  const [selectedApps, setSelectedApps] = useState<AffinityApp[]>(['Designer']);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const toggleApp = (app: AffinityApp) => {
    setSelectedApps((prev) =>
      prev.includes(app) ? prev.filter((item) => item !== app) : [...prev, app]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !handle.trim() || selectedApps.length === 0) {
      setError('Enter an asset title, your creator handle, and at least one Affinity app.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setTitle('');
    setHandle('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Submit Affinity Asset"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0b0d]/90 p-4 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg border-[1.5px] border-[#f8f7f4] bg-[#0b0b0d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-[#f8f7f4] px-6 py-4">
          <h3 className="font-display text-base font-extrabold uppercase tracking-tight text-[#f8f7f4]">
            Submit Your Work
          </h3>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close submission modal"
            className="border border-[#f8f7f4]/20 p-1.5 text-[#f8f7f4]/70 hover:border-[#f8f7f4] hover:text-[#f8f7f4] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#d4ff00] bg-[#d4ff00]/10 text-[#d4ff00]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h4 className="font-display text-lg font-extrabold uppercase text-[#f8f7f4]">
              Submission Queued
            </h4>
            <p className="text-sm text-[#f8f7f4]/70">
              Thank you, <span className="font-semibold text-[#f8f7f4]">{handle}</span>. Your{' '}
              <span className="font-semibold text-[#f8f7f4]">{category}</span> package &ldquo;{title}
              &rdquo; is queued for V2 compatibility verification.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-2 inline-flex items-center justify-center bg-[#d4ff00] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b0b0d] hover:bg-[#e5ff54] cursor-pointer"
            >
              Back to Catalog
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div>
              <label
                htmlFor="asset-title"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#f8f7f4]/70"
              >
                Asset Pack Title
              </label>
              <input
                id="asset-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Modular Swiss Zine Grid v2"
                className="mt-1.5 w-full border-[1.5px] border-[#f8f7f4]/30 bg-transparent px-3.5 py-2.5 text-sm text-[#f8f7f4] placeholder:text-[#f8f7f4]/35 focus:border-[#d4ff00] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="creator-handle"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#f8f7f4]/70"
                >
                  Creator Handle
                </label>
                <input
                  id="creator-handle"
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@your_handle"
                  className="mt-1.5 w-full border-[1.5px] border-[#f8f7f4]/30 bg-transparent px-3.5 py-2.5 text-sm text-[#f8f7f4] placeholder:text-[#f8f7f4]/35 focus:border-[#d4ff00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="asset-category"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#f8f7f4]/70"
                >
                  Category
                </label>
                <select
                  id="asset-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full border-[1.5px] border-[#f8f7f4]/30 bg-[#0b0b0d] px-3.5 py-2.5 text-sm text-[#f8f7f4] focus:border-[#d4ff00] focus:outline-none"
                >
                  <option value="Scripts">Scripts (.js)</option>
                  <option value="Templates">Templates (.afdesign / .afpub)</option>
                  <option value="Mockups">Mockups (.afphoto)</option>
                  <option value="Brushes">Brushes (.afbrushes)</option>
                  <option value="Macros">Macros & LUTs (.afmacros)</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#f8f7f4]/70">
                Affinity App Support
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {(['Designer', 'Photo', 'Publisher'] as AffinityApp[]).map((app) => {
                  const active = selectedApps.includes(app);
                  return (
                    <button
                      key={app}
                      type="button"
                      onClick={() => toggleApp(app)}
                      className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-xs uppercase transition-colors cursor-pointer ${
                        active
                          ? 'border-[#d4ff00] bg-[#d4ff00]/10 text-[#f8f7f4]'
                          : 'border-[#f8f7f4]/20 bg-transparent text-[#f8f7f4]/60 hover:text-[#f8f7f4]'
                      }`}
                    >
                      <span
                        className="h-2 w-2"
                        style={{ backgroundColor: APP_COLORS[app] }}
                        aria-hidden="true"
                      />
                      {app}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && <p className="font-mono text-xs text-red-400">{error}</p>}

            <div className="flex items-center justify-end gap-3 border-t border-[#f8f7f4]/15 pt-4">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 font-mono text-xs uppercase text-[#f8f7f4]/60 hover:text-[#f8f7f4] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#d4ff00] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b0b0d] hover:bg-[#e5ff54] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Submit Free Asset
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function JoinCommunityModal({ isOpen, onClose }: JoinModalProps) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setJoined(true);
  };

  const handleClose = () => {
    setJoined(false);
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Join AffinityHub Free"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0b0d]/90 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md border-[1.5px] border-[#f8f7f4] bg-[#0b0b0d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-[1.5px] border-[#f8f7f4] px-6 py-4">
          <h3 className="font-display text-base font-extrabold uppercase tracking-tight text-[#f8f7f4]">
            Join Free
          </h3>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close join modal"
            className="border border-[#f8f7f4]/20 p-1.5 text-[#f8f7f4]/70 hover:border-[#f8f7f4] hover:text-[#f8f7f4] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {joined ? (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#d4ff00] bg-[#d4ff00]/10 text-[#d4ff00]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h4 className="font-display text-lg font-extrabold uppercase text-[#f8f7f4]">
              Profile Created
            </h4>
            <p className="text-sm text-[#f8f7f4]/70">
              Verification link sent to <span className="font-semibold text-[#f8f7f4]">{email}</span>.
              Bookmark collections and sync scripts across your Affinity workspace.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 inline-flex items-center justify-center bg-[#d4ff00] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b0b0d] hover:bg-[#e5ff54] cursor-pointer"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <form onSubmit={handleJoin} className="space-y-4 p-6">
            <p className="text-sm leading-relaxed text-[#f8f7f4]/70">
              Create a free community profile to bookmark asset packs, follow independent script
              authors, and get weekly curated drops.
            </p>
            <div>
              <label
                htmlFor="join-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#f8f7f4]/70"
              >
                Email Address
              </label>
              <input
                id="join-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="mt-1.5 w-full border-[1.5px] border-[#f8f7f4]/30 bg-transparent px-3.5 py-2.5 text-sm text-[#f8f7f4] placeholder:text-[#f8f7f4]/35 focus:border-[#d4ff00] focus:outline-none"
              />
            </div>
            {error && <p className="font-mono text-xs text-red-400">{error}</p>}
            <button
              type="submit"
              className="w-full bg-[#d4ff00] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0b0b0d] transition-colors hover:bg-[#e5ff54] cursor-pointer"
            >
              Create Free Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
