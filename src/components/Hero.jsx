import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <span className="tagline">Sua jornada de fé começa aqui</span>
          <h1>Encontre a missa mais próxima de você</h1>
          <p>
            Conecte-se com sua fé. Veja os horários de missa em Teresina hoje, localize igrejas e celebrações e
            comunidades em toda a capital piauiense com clareza e agilidade.
          </p>

          <div className="hero-btns">
            <Link
              href="/missa-hoje/"
              className="btn btn-gold btn-large"
            >
              Buscar Missas
            </Link>
            <Link href="/missa-domingo/" className="btn btn-outline">
              Missas de domingo
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="eucharist-illustration">
            <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: "#B8860B", stopOpacity: 1 }} />
                  <stop offset="50%" style={{ stopColor: "#D4A72C", stopOpacity: 1 }} />
                  <stop offset="70%" style={{ stopColor: "#F3E5AB", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#B8860B", stopOpacity: 1 }} />
                </linearGradient>

                <radialGradient id="hostGradient">
                  <stop offset="80%" style={{ stopColor: "#FFFFFF", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#F4F1E8", stopOpacity: 1 }} />
                </radialGradient>

                <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              <g className="anim-rays">
                <circle cx="200" cy="180" r="80" fill="url(#goldGradient)" opacity="0.1" />
                <g stroke="#D4A72C" strokeWidth="2" strokeLinecap="round" opacity="0.5">
                  <line x1="200" y1="90" x2="200" y2="60" />
                  <line x1="263" y1="117" x2="285" y2="95" />
                  <line x1="290" y1="180" x2="320" y2="180" />
                  <line x1="263" y1="243" x2="285" y2="265" />
                  <line x1="137" y1="117" x2="115" y2="95" />
                  <line x1="110" y1="180" x2="80" y2="180" />
                  <line x1="137" y1="243" x2="115" y2="265" />
                </g>
              </g>

              <g className="anim-host-group">
                <circle
                  className="host-body"
                  cx="200"
                  cy="180"
                  r="45"
                  fill="url(#hostGradient)"
                  stroke="#E9E5D8"
                  strokeWidth="1"
                />
                <g stroke="#D4A72C" strokeWidth="1.5" strokeLinecap="round" opacity="0.4">
                  <line x1="200" y1="165" x2="200" y2="195" />
                  <line x1="185" y1="180" x2="215" y2="180" />
                </g>
              </g>

              <g className="chalice-group">
                <path
                  className="chalice-part"
                  d="M140 220C140 220 140 310 200 310C260 310 260 220 260 220H140Z"
                  fill="url(#goldGradient)"
                />
                <rect
                  className="chalice-part"
                  x="194"
                  y="300"
                  width="12"
                  height="60"
                  fill="url(#goldGradient)"
                />
                <ellipse cx="200" cy="325" rx="15" ry="8" fill="url(#goldGradient)" />
                <path
                  className="chalice-part"
                  d="M150 370C150 360 170 355 200 355C230 355 250 360 250 370V380H150V370Z"
                  fill="url(#goldGradient)"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}