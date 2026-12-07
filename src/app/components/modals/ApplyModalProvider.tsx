'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import ApplyModal from './ApplyModal';

export interface ApplyModalOptions {
  program?: string;
  specialization?: string;
}

interface ApplyModalContextValue {
  isOpen: boolean;
  openModal: (options?: ApplyModalOptions) => void;
  closeModal: () => void;
}

const ApplyModalContext = createContext<ApplyModalContextValue | null>(null);

export function useApplyModal(): ApplyModalContextValue {
  const ctx = useContext(ApplyModalContext);
  if (!ctx) {
    throw new Error('useApplyModal must be used inside ApplyModalProvider');
  }
  return ctx;
}

export function ApplyModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOptions, setModalOptions] = useState<ApplyModalOptions>({});

  const openModal = useCallback((options?: ApplyModalOptions) => {
    setModalOptions(options ?? {});
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Only intercept elements explicitly marked with data-open-apply-modal
  useEffect(() => {
    const handleExplicitTrigger = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>('[data-open-apply-modal]');
      if (!trigger) return;

      e.preventDefault();
      const program = trigger.dataset.program || undefined;
      const specialization = trigger.dataset.specialization || undefined;
      openModal({ program, specialization });
    };

    document.addEventListener('click', handleExplicitTrigger);
    return () => document.removeEventListener('click', handleExplicitTrigger);
  }, [openModal]);

  return (
    <ApplyModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <ApplyModal
        isOpen={isOpen}
        onClose={closeModal}
        {...modalOptions}
      />
    </ApplyModalContext.Provider>
  );
}

export default ApplyModalProvider;