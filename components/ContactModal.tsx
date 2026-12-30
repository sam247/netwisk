"use client";

import { useRef, useState } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import type { Topic } from "@/lib/enquiry";

/** A button that opens the enquiry form in a dialog. The form only mounts once opened. */
export function ContactModal({
  label,
  className = "btn btn-light btn-lg",
  title = "Get in touch",
  intro = "Tell us a little and we'll get back to you.",
  topics,
  defaultTopic,
  showLink = false,
  messageLabel = "Message",
  messagePlaceholder = "What would you like to talk about?",
  formName = "contact",
  children,
}: {
  label: string;
  className?: string;
  title?: string;
  intro?: string;
  topics?: Topic[];
  defaultTopic?: Topic;
  showLink?: boolean;
  messageLabel?: string;
  messagePlaceholder?: string;
  formName?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => { setOpen(true); ref.current?.showModal(); };
  const close = () => { ref.current?.close(); };

  return (
    <>
      <button type="button" className={className} onClick={show}>{label}{children}</button>
      <dialog
        ref={ref}
        className="modal"
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div className="modal-in">
          <button type="button" className="modal-x" aria-label="Close" onClick={close}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <h2>{title}</h2>
          <p className="modal-intro">{intro}</p>
          {open && (
            <EnquiryForm
              topics={topics ?? ["General enquiry", "Partner", "Sell"]}
              defaultTopic={defaultTopic}
              showLink={showLink}
              messageLabel={messageLabel}
              messagePlaceholder={messagePlaceholder}
              submitLabel="Send"
              formName={formName}
            />
          )}
        </div>
      </dialog>
    </>
  );
}
