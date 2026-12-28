import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { PROFILE } from '../data/portfolio';

const RESUME_STORAGE_KEY = 'kanthan_custom_resume_v1';

interface StoredResume {
  fileName: string;
  dataUrl: string;
}

export default function ResumeSection() {
  const [resumeUrl, setResumeUrl] = useState<string>(PROFILE.resumePdfUrl);
  const [fileName, setFileName] = useState<string>('Kanthan_E_Resume.pdf');
  const [isCustomUpload, setIsCustomUpload] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [notice, setNotice] = useState('');
  const objectUrlRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RESUME_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredResume;
        if (parsed.dataUrl?.startsWith('data:application/pdf') && parsed.fileName) {
          setResumeUrl(parsed.dataUrl);
          setFileName(parsed.fileName);
          setIsCustomUpload(true);
        }
      }
    } catch {
      // Fallback to original resume PDF
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setUploadError('Please select a valid PDF file (.pdf).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Please choose a PDF file smaller than 10 MB.');
      return;
    }

    setUploadError('');
    setNotice('');

    // Save smaller PDFs in localStorage so the replacement persists across refreshes
    if (file.size <= 2.5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        if (result.startsWith('data:application/pdf')) {
          if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
            objectUrlRef.current = null;
          }
          setResumeUrl(result);
          setFileName(file.name);
          setIsCustomUpload(true);
          try {
            const payload: StoredResume = { fileName: file.name, dataUrl: result };
            localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(payload));
            setNotice('Resume updated and saved in this browser.');
          } catch {
            setNotice('Resume updated for this session.');
          }
        }
      };
      reader.readAsDataURL(file);
    } else {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      const nextUrl = URL.createObjectURL(file);
      objectUrlRef.current = nextUrl;
      setResumeUrl(nextUrl);
      setFileName(file.name);
      setIsCustomUpload(true);
      setNotice('Resume loaded for preview (files over 2.5 MB apply to the current session).');
    }
  };

  const handleReset = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    try {
      localStorage.removeItem(RESUME_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setResumeUrl(PROFILE.resumePdfUrl);
    setFileName('Kanthan_E_Resume.pdf');
    setIsCustomUpload(false);
    setUploadError('');
    setNotice('Original resume PDF restored.');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section id="resume" className="bg-surface border-y border-rule">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Actions */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Resume
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-secondary">
              View or download my resume PDF below, or upload a newer PDF file to replace the displayed document.
            </p>

            <div className="mt-6 rounded-lg border border-rule bg-paper p-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-navy-tint text-navy flex items-center justify-center shrink-0">
                  <i className="bi bi-file-earmark-pdf-fill text-xl" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-ink truncate">
                    {fileName}
                  </p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {isCustomUpload ? 'Uploaded PDF resume' : 'Original resume PDF'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-navy text-surface font-display font-semibold text-sm hover:bg-navy-dark transition-colors cursor-pointer"
                >
                  <i className="bi bi-eye" aria-hidden="true" />
                  <span>View Resume</span>
                </button>
                <a
                  href={resumeUrl}
                  download={fileName}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-rule-strong bg-surface text-ink font-display font-semibold text-sm hover:border-navy hover:text-navy transition-colors"
                >
                  <i className="bi bi-download" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Replace / Upload & Restore Original PDF */}
            <div className="mt-5">
              <input
                ref={fileInputRef}
                id="resume-upload"
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
              <div className="flex flex-wrap items-center gap-3">
                <label
                  htmlFor="resume-upload"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-dashed border-rule-strong text-ink-secondary hover:text-navy hover:border-navy font-mono text-xs cursor-pointer transition-colors"
                >
                  <i className="bi bi-upload" aria-hidden="true" />
                  <span>Replace / Upload Resume</span>
                </label>
                {isCustomUpload && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-navy hover:underline cursor-pointer"
                  >
                    <i className="bi bi-arrow-counterclockwise" aria-hidden="true" />
                    <span>Restore Original PDF</span>
                  </button>
                )}
              </div>
              {uploadError && (
                <p className="mt-2 font-mono text-xs text-red-700">{uploadError}</p>
              )}
              {notice && (
                <p className="mt-2 font-mono text-xs text-navy">{notice}</p>
              )}
            </div>
          </div>

          {/* Right Embedded PDF Viewer */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-rule bg-subtle overflow-hidden shadow-sm">
              <div className="px-4 py-2.5 bg-navy text-surface text-xs font-mono truncate">
                {fileName}
              </div>
              <iframe
                key={resumeUrl}
                src={`${resumeUrl}#view=FitH`}
                title={`${PROFILE.name} Resume PDF`}
                className="w-full h-[520px] bg-surface"
              />
            </div>
          </div>
        </div>
      </div>

      {/* View Resume Modal */}
      {viewerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF viewer"
          className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setViewerOpen(false)}
        >
          <div
            className="bg-surface rounded-lg border border-rule-strong w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 bg-navy text-surface flex items-center justify-between gap-4">
              <span className="font-mono text-xs truncate">{fileName}</span>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={resumeUrl}
                  download={fileName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gold text-navy-dark font-display font-semibold text-xs hover:bg-[#e1b864] transition-colors"
                >
                  <i className="bi bi-download" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => setViewerOpen(false)}
                  className="w-8 h-8 rounded border border-white/25 text-surface hover:bg-white/10 flex items-center justify-center cursor-pointer"
                  aria-label="Close resume viewer"
                >
                  <i className="bi bi-x-lg" aria-hidden="true" />
                </button>
              </div>
            </div>
            <iframe
              key={`modal-${resumeUrl}`}
              src={`${resumeUrl}#view=FitH`}
              title="Resume PDF"
              className="w-full flex-1 bg-surface"
            />
          </div>
        </div>
      )}
    </section>
  );
}
