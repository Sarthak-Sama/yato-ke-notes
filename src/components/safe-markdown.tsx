import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type SafeMarkdownProps = {
  markdown: string;
};

export function SafeMarkdown({ markdown }: SafeMarkdownProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      skipHtml
      components={{
        h1: ({ children }) => <h1 className="mb-5 mt-10 font-sans text-4xl font-black uppercase leading-none tracking-[-0.055em] text-[var(--ink)]">{children}</h1>,
        h2: ({ children }) => <h2 className="mb-4 mt-10 font-sans text-3xl font-black uppercase leading-none tracking-[-0.045em] text-[var(--ink)]">{children}</h2>,
        h3: ({ children }) => <h3 className="mb-3 mt-8 font-sans text-2xl font-black uppercase tracking-[-0.035em] text-[var(--ink)]">{children}</h3>,
        p: ({ children }) => <p className="my-5 leading-8 text-[var(--ink)]">{children}</p>,
        a: ({ children, href }) => (
          <a
            href={href}
            className="font-bold text-[var(--accent-deep)] underline decoration-2 underline-offset-4 outline-none hover:bg-[var(--accent)] hover:text-[#111] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-7 rotate-[-0.2deg] border-l-4 border-[var(--line)] bg-[var(--card)] px-5 py-1 font-mono text-sm text-[var(--muted)] shadow-[3px_3px_0_var(--shadow)]">{children}</blockquote>
        ),
        ul: ({ children }) => <ul className="my-5 list-square space-y-2 pl-6 leading-7 marker:text-[var(--accent)]">{children}</ul>,
        ol: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6 font-mono leading-7 marker:font-black marker:text-[var(--accent-deep)]">{children}</ol>,
        li: ({ children }) => <li className="pl-1">{children}</li>,
        hr: () => <hr className="my-10 rotate-[-0.25deg] border-0 border-t-4 border-[var(--line)]" />,
        code: ({ children, className }) =>
          className ? (
            <code className={className}>{children}</code>
          ) : (
            <code className="border border-[var(--line)] bg-[var(--card)] px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--ink)]">{children}</code>
          ),
        pre: ({ children }) => (
          <pre className="my-7 overflow-x-auto border-2 border-[var(--line)] bg-[var(--code)] p-5 font-mono text-sm leading-6 text-[var(--code-ink)] shadow-[5px_5px_0_var(--shadow)]">
            {children}
          </pre>
        ),
        table: ({ children }) => (
          <div className="my-7 overflow-x-auto">
            <table className="w-full border-collapse font-sans text-sm">{children}</table>
          </div>
        ),
        th: ({ children }) => <th className="border-b-2 border-[var(--line)] px-3 py-2 text-left font-mono text-xs font-black uppercase">{children}</th>,
        td: ({ children }) => <td className="border-b border-[var(--line)] px-3 py-2 align-top">{children}</td>,
        img: ({ src, alt }) => (
          // Markdown images can point to arbitrary authors' URLs, so Next Image cannot safely predeclare their hosts.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src ?? ""} alt={alt ?? ""} className="my-8 h-auto max-w-full rotate-[-0.2deg] border-2 border-[var(--line)] shadow-[6px_6px_0_var(--shadow)]" />
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
