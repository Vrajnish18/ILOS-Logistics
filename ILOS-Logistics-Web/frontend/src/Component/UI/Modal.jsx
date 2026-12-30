import { useEffect } from "react";
import Icon from "./Icons";

export default function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return;
    const fn = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,34,53,0.45)] z-[60] grid place-items-center p-[20px]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section className="w-[min(620px,100%)] max-h-[90vh] overflow-auto bg-white rounded-[12px] shadow-[0_25px_70px_rgba(10,30,50,0.22)]">
        <header className="flex justify-between items-start px-[24px] py-[22px] border-b border-[#edf1f4]">
          <div>
            <span className="text-[14px] tracking-[1.35px] font-bold text-[#525f6d]">
              ILOS WORKSPACE
            </span>
            <h2 className="text-[19px] text-[#193653] mt-[6px] mb-0">
              {title}
            </h2>
          </div>
          <button
            type="button"
            className="w-[36px] h-[36px] border border-transparent bg-transparent text-[#607187] rounded-[8px] inline-grid place-items-center hover:bg-[#f1f5f8] hover:border-[#e5ebf0]"
            onClick={onClose}
          >
            <Icon name="X" />
          </button>
        </header>
        <div className="px-[24px] py-[23px]">{children}</div>
        {footer && (
          <footer className="px-[24px] py-[15px] border-t border-[#edf1f4] flex justify-end gap-[8px]">
            {footer}
          </footer>
        )}
      </section>
    </div>
  );
}
