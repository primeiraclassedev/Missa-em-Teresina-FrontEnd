"use client";

import { useRouter } from "next/navigation";
import { Field, Select } from "@/components/ui/Field";

export default function OracoesFiltro({ categorias, categoriaSelecionada }) {
  const router = useRouter();

  function handleChange(event) {
    const valor = event.target.value;
    if (valor) {
      router.push(`/oracoes?categoria=${encodeURIComponent(valor)}`);
    } else {
      router.push("/oracoes");
    }
  }

  return (
    <aside className="lp-sidebar">
      <div className="lp-sticky-sidebar">
        <section className="lp-sidebar-box">
          <h3 className="lp-sidebar-title">Categorias</h3>
          <form method="get" action="/oracoes" className="lp-sidebar-form">
            <div className="lp-form-group">
              <Field id="categoria-select" label="Selecione para filtrar:">
                {(props) => (
                  <Select
                    {...props}
                    name="categoria"
                    value={categoriaSelecionada}
                    onChange={handleChange}
                  >
                    <option value="">Todas as categorias</option>
                    {categorias.map((categoria) => (
                      <option key={categoria} value={categoria}>
                        {categoria}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
            </div>
          </form>
        </section>
      </div>
    </aside>
  );
}
