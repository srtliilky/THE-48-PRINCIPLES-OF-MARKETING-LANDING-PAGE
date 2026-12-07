import { createFileRoute, Link } from "@tanstack/react-router";
import { BOOK, PDF_DOWNLOAD_URL, PDF_VIEW_URL } from "@/lib/site";

// Post-purchase page. Not linked from the site navigation, and kept out of search results.
export const Route = createFileRoute("/thankyou")({
  component: ThankYou,
  head: () => ({
    meta: [
      { title: "Thank you — The 48 Principles of Marketing" },
      { name: "description", content: "Download your copy of The 48 Principles of Marketing." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

export function ThankYou() {
  return (
    <div className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background text-foreground">
      {/* Same warm key light as the landing hero */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(45% 50% at 50% 42%, oklch(0.8 0.12 82 / 11%), transparent 70%)" }}
      />

      <header className="container-x flex h-20 items-center">
        <Link to="/" className="group flex items-center gap-3" aria-label="The 48 Principles of Marketing — home">
          <span className="display whitespace-nowrap text-xl tracking-[-0.02em]">The 48</span>
          <span aria-hidden className="rule-gold w-8 transition-all duration-500 group-hover:w-12" />
        </Link>
      </header>

      <main className="container-x flex flex-1 items-center justify-center py-16">
        <div className="mx-auto max-w-2xl text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <p className="label text-gold">Order confirmed</p>
          <h1 className="mt-6">
            <span className="display block text-[clamp(2.75rem,8vw,5.5rem)]">Thank you.</span>
            <span className="voice text-gold block text-[clamp(3rem,8.5vw,6rem)] leading-[1]">It's yours.</span>
          </h1>
          <span aria-hidden className="rule-gold mx-auto mt-8 block w-[min(20rem,70%)]" />

          <p className="fs-lead mx-auto mt-8 max-w-lg leading-relaxed text-muted-foreground">
            Your copy of <span className="text-foreground">{BOOK.title}</span> is ready. Download the PDF below.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <a href={PDF_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg group">
              <span>Download PDF</span>
              <svg aria-hidden viewBox="0 0 24 24" className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 4v12M6 11l6 6 6-6M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href={PDF_VIEW_URL} target="_blank" rel="noopener noreferrer" className="label link-line text-muted-foreground hover:text-foreground">
              Or open it in Google Drive
            </a>
          </div>

          <div className="mx-auto mt-12 max-w-md border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground">
            <p>
              <span className="font-semibold text-foreground">Save the file to your device</span> so you can read it anytime, on any
              phone, tablet or computer.
            </p>
            <p className="mt-3">
              Can't find it? Check your <span className="text-foreground">Downloads</span> folder, and your email (including{" "}
              <span className="text-foreground">spam</span>) for your copy.
            </p>
          </div>
        </div>
      </main>

      <footer className="container-x flex flex-col items-center justify-between gap-4 border-t border-border py-8 sm:flex-row">
        <Link to="/" className="label link-line text-muted-foreground hover:text-foreground">
          Back to the book
        </Link>
        <p className="label text-faint">© 2026 {BOOK.author}</p>
      </footer>
    </div>
  );
}
