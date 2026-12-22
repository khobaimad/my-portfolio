export default function Section({ id, file, children }) {
  return (
    <section id={id} className="section">
      <h2 className="file">{file}</h2>
      {children}
    </section>
  )
}
