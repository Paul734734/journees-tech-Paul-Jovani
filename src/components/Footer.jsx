const annee = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="pied">
      <p>{`© ${annee} ISTILE. Contact : contact@example.com`}</p>
    </footer>
  )
}
