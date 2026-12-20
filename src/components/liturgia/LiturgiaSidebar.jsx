export default function LiturgiaSidebar({ oracoes = {}, antifonas = {} }) {
  const temOracoes = oracoes.coleta || oracoes.oferendas || oracoes.comunhao;
  const temAntifonas = Boolean(antifonas.comunhao);

  if (!temOracoes && !temAntifonas) return null;

  return (
    <aside className="lp-sidebar">
      <div className="lp-sticky-sidebar">
        {temOracoes && (
          <section className="lp-sidebar-box">
            <h3 className="lp-sidebar-title">Orações</h3>

            {oracoes.coleta && (
              <div className="lp-prayer-item">
                <strong>Coleta</strong>
                <p>{oracoes.coleta}</p>
              </div>
            )}

            {oracoes.oferendas && (
              <div className="lp-prayer-item">
                <strong>Sobre as Oferendas</strong>
                <p>{oracoes.oferendas}</p>
              </div>
            )}

            {oracoes.comunhao && (
              <div className="lp-prayer-item">
                <strong>Pós-Comunhão</strong>
                <p>{oracoes.comunhao}</p>
              </div>
            )}
          </section>
        )}

        {temAntifonas && (
          <section className="lp-sidebar-box">
            <h3 className="lp-sidebar-title">Antífonas</h3>
            <div className="lp-prayer-item">
              <strong>Comunhão</strong>
              <p>{antifonas.comunhao}</p>
            </div>
          </section>
        )}
      </div>
    </aside>
  );
}