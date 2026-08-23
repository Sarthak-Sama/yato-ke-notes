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
        h1: ({ children }) => <h1 className="mb-5 mt-10 text-3xl font-semibold tracking-[-0.025em] text-[#252924]">{children}</h1>,
        h2: ({ children }) => <h2 className="mb-4 mt-10 text-2xl font-semibold tracking-[-0.02em] text-[#2c312b]">{children}</h2>,
        h3: ({ children }) => <h3 className="mb-3 mt-8 text-xl font-semibold text-[#343a32]">{children}</h3>,
        p: ({ children }) => <p className="my-5 leading-8 text-[#343832]">{children}</p>,
        a: ({ children, href }) => (
          <a
            href={href}
            className="rounded-sm text-[#7e472f] underline decoration-[#a86b50]/60 underline-offset-4 outline-none hover:text-[#5e321f] focus-visible:ring-2 focus-visible:ring-[#8b4e32]"
          >
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-7 border-l-2 border-[#8a9275] pl-5 italic text-[#555c50]">{children}</blockquote>
        ),
        ul: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6 leading-7 marker:text-[#8b4e32]">{children}</ul>,
        ol: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6 leading-7 marker:text-[#8b4e32]">{children}</ol>,
        li: ({ children }) => <li className="pl-1">{children}</li>,
        hr: () => <hr className="my-10 rotate-[-0.25deg] border-0 border-t border-[#858b78]/55" />,
        code: ({ children, className }) =>
          className ? (
            <code className={className}>{children}</code>
          ) : (
            <code className="rounded bg-[#ded8c8] px-1.5 py-0.5 font-mono text-[0.88em] text-[#4e3c33]">{children}</code>
          ),
        pre: ({ children }) => (
          <pre className="my-7 overflow-x-auto rounded-sm border border-[#777d6c]/35 bg-[#292d29] p-5 font-mono text-sm leading-6 text-[#eee9dc] shadow-[3px_3px_0_rgba(91,95,80,0.14)]">
            {children}
          </pre>
        ),
        table: ({ children }) => (
          <div className="my-7 overflow-x-auto">
            <table className="w-full border-collapse font-sans text-sm">{children}</table>
          </div>
        ),
        th: ({ children }) => <th className="border-b-2 border-[#777d6c]/55 px-3 py-2 text-left font-semibold">{children}</th>,
        td: ({ children }) => <td className="border-b border-[#777d6c]/30 px-3 py-2 align-top">{children}</td>,
        img: ({ src, alt }) => (
          // Markdown images can point to arbitrary authors' URLs, so Next Image cannot safely predeclare their hosts.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src ?? ""} alt={alt ?? ""} className="my-8 h-auto max-w-full rounded-sm" />
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
