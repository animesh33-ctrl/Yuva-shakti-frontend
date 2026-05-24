export default function Footer() {
  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-text)] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-black">YuvaShakti</h2>

          <p className="text-[color:var(--footer-text)]/80 mt-4 leading-7">
            Empowering the youth of West Bengal with financial support and
            employment opportunities.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>

          <ul className="space-y-3 text-[color:var(--footer-text)]/80">
            <li>About Scheme</li>
            <li>Apply</li>
            <li>Track</li>
            <li>Login</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Contact</h3>

          <ul className="space-y-3 text-[color:var(--footer-text)]/80">
            <li>1800-425-XXXX</li>
            <li>support@yuvashakti.gov.in</li>
            <li>Kolkata, West Bengal</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
