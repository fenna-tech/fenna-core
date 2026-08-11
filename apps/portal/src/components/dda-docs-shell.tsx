"use client";

import {
  createContext,
  FormEvent,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { Lock } from "lucide-react";
import { Layout } from "nextra-theme-docs";
import {
  DDA_DOCS_STORAGE_KEY,
  DDA_DOCS_UNLOCK_EVENT,
  DDA_DOCS_UNLOCKED_EVENT,
} from "@/components/dda-section-separator-title";

/** Slugs under “Using the portal (DDA)” that stay password-protected. */
export const DDA_PROTECTED_SLUGS = [
  "for-clinic-staff",
  "creating-a-parent-link",
  "for-parents",
  "after-an-upload",
  "how-it-works",
] as const;

const DDA_PROTECTED_SET = new Set<string>(DDA_PROTECTED_SLUGS);

const PASSWORD = "***REMOVED***";
const DDA_SEPARATOR_KEY = "-- Using the portal";

type AccessStatus = "checking" | "locked" | "unlocked";

type DdaDocsAccessValue = {
  status: AccessStatus;
  unlocked: boolean;
  unlockWithPassword: (password: string) => boolean;
  openUnlockModal: () => void;
};

const DdaDocsAccessContext = createContext<DdaDocsAccessValue | null>(null);

function readStoredUnlock(): boolean {
  try {
    return window.localStorage.getItem(DDA_DOCS_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function persistUnlock() {
  try {
    window.localStorage.setItem(DDA_DOCS_STORAGE_KEY, "1");
  } catch {
    // Still unlock this session if storage is unavailable.
  }
}

export function useDdaDocsAccess() {
  const value = useContext(DdaDocsAccessContext);
  if (!value) {
    throw new Error("useDdaDocsAccess must be used within DdaDocsShell");
  }
  return value;
}

function isDdaProtectedPath(pathname: string | null): boolean {
  if (!pathname) return false;
  const match = pathname.match(/^\/secure-upload-portal\/docs\/([^/]+)/);
  if (!match) return false;
  return DDA_PROTECTED_SET.has(match[1]);
}

/**
 * Hide protected clinic pages while locked. The separator title (with lock) is
 * provided by content/_meta.jsx so Nextra always renders it.
 */
function adaptPageMap(pageMap: unknown[], unlocked: boolean): unknown[] {
  if (unlocked) return pageMap;

  return pageMap.flatMap((raw) => {
    if (!raw || typeof raw !== "object") return [raw];
    const item = raw as Record<string, unknown>;

    if (typeof item.name === "string" && DDA_PROTECTED_SET.has(item.name)) {
      return [];
    }

    if (item.data && typeof item.data === "object") {
      const data = { ...(item.data as Record<string, unknown>) };
      for (const slug of DDA_PROTECTED_SLUGS) {
        if (data[slug] === undefined) continue;
        const current = data[slug];
        const title =
          typeof current === "string"
            ? current
            : typeof current === "object" &&
                current !== null &&
                "title" in current &&
                typeof (current as { title: unknown }).title === "string"
              ? (current as { title: string }).title
              : slug;
        data[slug] = { title, display: "hidden" };
      }
      // Keep separator key present; title comes from the JSX meta component.
      if (data[DDA_SEPARATOR_KEY] && typeof data[DDA_SEPARATOR_KEY] === "object") {
        data[DDA_SEPARATOR_KEY] = {
          ...(data[DDA_SEPARATOR_KEY] as object),
          type: "separator",
        };
      }
      return [{ ...item, data }];
    }

    if (Array.isArray(item.children)) {
      return [
        {
          ...item,
          children: adaptPageMap(item.children as unknown[], unlocked),
        },
      ];
    }

    return [item];
  });
}

function UnlockDialog({
  open,
  status,
  onClose,
  onSubmitPassword,
}: {
  open: boolean;
  status: AccessStatus;
  onClose: () => void;
  onSubmitPassword: (password: string) => boolean;
}) {
  const inputId = useId();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!open) {
      setPassword("");
      setError(false);
    }
  }, [open]);

  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (onSubmitPassword(password)) {
      setPassword("");
      setError(false);
      return;
    }
    setError(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${inputId}-title`}
        className="w-full max-w-md rounded-2xl border border-forest/15 bg-card p-6 shadow-lg shadow-forest/10 sm:p-8"
      >
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-mist text-forest">
          <Lock className="h-5 w-5" aria-hidden />
        </div>
        <h2
          id={`${inputId}-title`}
          className="font-[family-name:var(--font-display)] text-2xl text-ink"
        >
          DDA docs are password protected
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Enter the clinic password to open the day-to-day GMA portal guides for
          DDA staff.
        </p>
        {status === "checking" ? (
          <p className="mt-6 text-sm text-ink-soft">Checking access…</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor={inputId}
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Password
              </label>
              <input
                id={inputId}
                type="password"
                name="password"
                autoComplete="current-password"
                autoFocus
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError(false);
                }}
                className="w-full rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-ink outline-none transition placeholder:text-ink-soft/50 focus:border-moss focus:ring-2 focus:ring-moss/25"
                placeholder="Enter password"
                aria-invalid={error}
                aria-describedby={error ? `${inputId}-error` : undefined}
              />
              {error ? (
                <p
                  id={`${inputId}-error`}
                  className="mt-2 text-sm text-red-700 dark:text-red-300"
                  role="alert"
                >
                  That password isn’t correct. Try again.
                </p>
              ) : null}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row-reverse">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-ink"
              >
                Unlock
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-forest/15 px-5 py-2.5 text-sm font-medium text-forest transition hover:bg-mist/60"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function PasswordGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { status, unlocked, openUnlockModal } = useDdaDocsAccess();
  const needsGate = isDdaProtectedPath(pathname);

  useEffect(() => {
    if (needsGate && status === "locked") {
      openUnlockModal();
    }
  }, [needsGate, status, openUnlockModal]);

  if (!needsGate || unlocked) {
    return children;
  }

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-mist text-forest">
        <Lock className="h-5 w-5" aria-hidden />
      </div>
      <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
        This guide is for DDA clinic staff
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
        Unlock the <strong>Using the portal (DDA)</strong> section in the
        sidebar to read these pages.
      </p>
      <button
        type="button"
        onClick={openUnlockModal}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-ink"
      >
        Enter password
      </button>
    </div>
  );
}

export function DdaDocsShell({
  pageMap,
  navbar,
  footer,
  children,
}: {
  pageMap: unknown[];
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const [status, setStatus] = useState<AccessStatus>("checking");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setStatus(readStoredUnlock() ? "unlocked" : "locked");
  }, []);

  const unlocked = status === "unlocked";

  const openUnlockModal = useCallback(() => {
    setModalOpen(true);
  }, []);

  const unlockWithPassword = useCallback((password: string) => {
    if (password !== PASSWORD) return false;
    persistUnlock();
    setStatus("unlocked");
    setModalOpen(false);
    window.dispatchEvent(new Event(DDA_DOCS_UNLOCKED_EVENT));
    return true;
  }, []);

  useEffect(() => {
    function onUnlockRequest() {
      openUnlockModal();
    }
    window.addEventListener(DDA_DOCS_UNLOCK_EVENT, onUnlockRequest);
    return () => {
      window.removeEventListener(DDA_DOCS_UNLOCK_EVENT, onUnlockRequest);
    };
  }, [openUnlockModal]);

  const accessValue = useMemo<DdaDocsAccessValue>(
    () => ({
      status,
      unlocked,
      unlockWithPassword,
      openUnlockModal,
    }),
    [status, unlocked, unlockWithPassword, openUnlockModal],
  );

  const adaptedPageMap = useMemo(
    () => adaptPageMap(pageMap, unlocked),
    [pageMap, unlocked],
  );

  return (
    <DdaDocsAccessContext.Provider value={accessValue}>
      <Layout
        navbar={navbar}
        pageMap={adaptedPageMap as never}
        docsRepositoryBase="https://github.com/mfan88/fenna-tech/tree/main/apps/portal"
        footer={footer}
        editLink={null}
        feedback={{ content: null }}
        sidebar={{ defaultMenuCollapseLevel: 2, toggleButton: true }}
        toc={{ title: "On this page" }}
      >
        <PasswordGate>{children}</PasswordGate>
      </Layout>
      <UnlockDialog
        open={modalOpen && status !== "unlocked"}
        status={status}
        onClose={() => setModalOpen(false)}
        onSubmitPassword={unlockWithPassword}
      />
    </DdaDocsAccessContext.Provider>
  );
}
