/** "Nemáš účet? Zaregistruj sa" style row under auth forms. */
export default function AuthLinkRow({ question, linkText, href }: { question: string; linkText: string; href: string }) {
  return (
    <p className="flex flex-wrap items-center justify-center gap-x-100 type-body">
      <span className="text-ink-muted">{question}</span>
      <a href={`#${href}`} className="inline-flex min-h-tap items-center type-body-strong text-ink underline">
        {linkText}
      </a>
    </p>
  )
}
