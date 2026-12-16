/** Questions and answers, always open so that everyone can read and search them. */
export default function Faq({ items, title = 'Questions' }: { items: [question: string, answer: string][]; title?: string }) {
  return (
    <section aria-label={title}>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {items.map(([question, answer]) => (
        <div key={question} className="mt-5">
          <h3 className="text-lg font-semibold text-white">{question}</h3>
          <p className="mt-1 leading-relaxed text-gray-300">{answer}</p>
        </div>
      ))}
    </section>
  )
}
