export default function Navbar({ onNewBrief }) {
  return (
    <div className="sticky top-4 z-50 mx-auto mt-4 max-w-[1220px] px-5">
      <nav className="flex items-center justify-between gap-4 rounded-full border border-[#210c02]/10 bg-white/90 py-2.5 pl-[22px] pr-3.5 shadow-[0_8px_30px_rgba(33,12,2,0.06)] backdrop-blur-md">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[1.05rem] font-extrabold tracking-widest uppercase text-[#210c02] no-underline"
        >
          <img
            src="/tycia-logo.jpg"
            alt="TYCIA Foundation — Turn Your Concern Into Action"
            className="h-11 w-auto object-contain mix-blend-multiply"
          />
          <span className="hidden sm:inline">TYCIA Foundation</span>
        </a>
        
        <button
          type="button"
          onClick={onNewBrief}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c42121] px-[22px] py-3 text-[0.95rem] font-bold text-white shadow-[0_12px_30px_rgba(196,33,33,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#9e1818] active:scale-[0.97]"
        >
          New FIR Brief
        </button>
      </nav>
    </div>
  )
}
