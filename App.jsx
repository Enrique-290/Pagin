import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";

function Container({ children }) {
  return <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>;
}

function Badge({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700 ${className}`}>
      {children}
    </span>
  );
}

function PrimaryButton({ children, to, onClick, type = "button" }) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold shadow-sm hover:shadow transition";
  const styles = "bg-[#002A5C] text-white";
  if (to) return <Link to={to} className={`${base} ${styles}`}>{children}</Link>;
  return <button type={type} onClick={onClick} className={`${base} ${styles}`}>{children}</button>;
}

function SecondaryButton({ children, to, onClick, type = "button" }) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 transition";
  if (to) return <Link to={to} className={base}>{children}</Link>;
  return <button type={type} onClick={onClick} className={base}>{children}</button>;
}

function TopBar() {
  return (
    <div className="w-full bg-gray-50 text-[13px] text-gray-700">
      <Container>
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <span>Atención 24/7</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Tarifas corporativas disponibles</span>
          </div>
          <a href="https://wa.me/525641234567" target="_blank" rel="noreferrer" className="font-medium text-green-600 hover:text-green-700">WhatsApp</a>
        </div>
      </Container>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const navLink = ({ isActive }) =>
    `px-3 py-2 rounded-xl text-sm font-medium ${isActive ? "text-white bg-gray-900" : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"}`;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur">
      <Container>
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-[#002A5C]"></div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide text-gray-900">Aéreos Siempre en Conexión</div>
              <div className="text-[11px] text-gray-500">El placer de volar y hacer negocios.</div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/vuelos" className={navLink}>Vuelos</NavLink>
            <NavLink to="/hoteles" className={navLink}>Hoteles</NavLink>
            <NavLink to="/autos" className={navLink}>Autos</NavLink>
            <NavLink to="/corporativo" className={navLink}>Corporativo</NavLink>
            <NavLink to="/promociones" className={navLink}>Promociones</NavLink>
            <NavLink to="/contacto" className={navLink}>Contacto</NavLink>
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <SecondaryButton to="/contacto">WhatsApp</SecondaryButton>
            <PrimaryButton to="/vuelos">Cotizar ahora</PrimaryButton>
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden rounded-xl border px-3 py-2 text-sm">
            Menú
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-3">
            <div className="grid gap-1">
              {[
                ["/vuelos", "Vuelos"],
                ["/hoteles", "Hoteles"],
                ["/autos", "Autos"],
                ["/corporativo", "Corporativo"],
                ["/promociones", "Promociones"],
                ["/contacto", "Contacto"],
              ].map(([to, label]) => (
                <NavLink key={to} to={to} className={({ isActive }) => `px-3 py-2 rounded-xl text-sm font-medium ${isActive ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"}`} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              ))}
              <div className="flex gap-2 pt-2">
                <SecondaryButton to="/contacto">WhatsApp</SecondaryButton>
                <PrimaryButton to="/vuelos">Cotizar ahora</PrimaryButton>
              </div>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}

function AirlinesStrip() {
  return (
    <div className="border-y bg-white">
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-4 py-4">
          <Badge>
            <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: "#002A5C" }} /> Aeroméxico
          </Badge>
          <Badge>
            <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: "#000000" }} /> Volaris
            <span className="ml-2 inline-flex gap-1">
              {['#E6007E','#7AC142','#FFD400','#00B5E2'].map(c => (
                <span key={c} className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: c }} />
              ))}
            </span>
          </Badge>
          <Badge>
            <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: "#6ECF3A" }} /> Viva Aerobus
          </Badge>
          <span className="text-xs text-gray-500">Mostramos opciones disponibles y tarifas especiales cuando apliquen.</span>
        </div>
      </Container>
    </div>
  );
}

function Hero() {
  const navigate = useNavigate();
  return (
    <div className="bg-gradient-to-b from-white to-gray-50">
      <Container>
        <div className="grid items-center gap-8 py-12 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">El placer de volar y hacer negocios.</h1>
            <p className="mt-3 text-gray-600">Encuentra tu mejor opción con apoyo humano, tarifas corporativas (cuando apliquen) y atención 24/7.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PrimaryButton onClick={() => navigate('/vuelos')}>Buscar vuelos</PrimaryButton>
              <SecondaryButton to="/corporativo">Empresas y grupos</SecondaryButton>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-green-500"/> Respuesta rápida</span>
              <span>•</span>
              <span>CFDI disponible</span>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <SearchCard compact />
          </div>
        </div>
      </Container>
    </div>
  );
}

function SearchCard({ compact = false }) {
  const [form, setForm] = useState({ origen: "", destino: "", ida: "", vuelta: "", pax: 1, clase: "Económica" });
  const navigate = useNavigate();
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    navigate("/vuelos", { state: { criteria: form } });
  };
  return (
    <form onSubmit={submit} className={`grid gap-3 ${compact ? "" : "md:grid-cols-2"}`}>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Origen</label>
        <input name="origen" value={form.origen} onChange={onChange} placeholder="MEX" className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Destino</label>
        <input name="destino" value={form.destino} onChange={onChange} placeholder="CUN" className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Ida</label>
        <input type="date" name="ida" value={form.ida} onChange={onChange} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Vuelta</label>
        <input type="date" name="vuelta" value={form.vuelta} onChange={onChange} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Pasajeros</label>
        <input type="number" min={1} name="pax" value={form.pax} onChange={onChange} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Clase</label>
        <select name="clase" value={form.clase} onChange={onChange} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300">
          <option>Económica</option>
          <option>Premium Economy</option>
          <option>Business</option>
          <option>First</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <PrimaryButton type="submit">Buscar</PrimaryButton>
      </div>
    </form>
  );
}

function Benefits() {
  const items = [
    { title: "Tarifas corporativas", desc: "Con Aeroméxico y Viva Aerobus cuando apliquen." },
    { title: "Gestión de grupos", desc: "Empresas, congresos y viajes escolares." },
    { title: "Atención humana real", desc: "Acompañamiento 24/7 por WhatsApp." },
    { title: "CFDI y pagos flexibles", desc: "Opciones de pago y facturación." },
  ];
  return (
    <section className="bg-white">
      <Container>
        <div className="grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-gray-900">{it.title}</div>
              <div className="mt-1 text-sm text-gray-600">{it.desc}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ModulesQuick() {
  const cards = [
    { path: "/vuelos", title: "Vuelos", desc: "Cotiza rutas nacionales e internacionales." },
    { path: "/hoteles", title: "Hoteles", desc: "Reserva por ciudad y fechas." },
    { path: "/autos", title: "Autos y transportación", desc: "Autos, vans, sprinters y autobuses." },
  ];
  return (
    <section className="bg-gray-50">
      <Container>
        <div className="grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold text-gray-900">{c.title}</div>
                <Badge>Disponible</Badge>
              </div>
              <div className="mt-1 text-sm text-gray-600">{c.desc}</div>
              <div className="mt-4">
                <PrimaryButton to={c.path}>Cotizar</PrimaryButton>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FAQ() {
  const qas = [
    { q: "¿Cómo cotizan los vuelos?", a: "Buscamos opciones en múltiples aerolíneas y te enviamos la mejor propuesta." },
    { q: "¿Pueden facturar?", a: "Sí, emitimos CFDI con los datos fiscales correctos." },
    { q: "¿Atienden grupos?", a: "Sí, contamos con experiencia en grupos empresariales y escolares." },
  ];
  return (
    <section className="bg-white">
      <Container>
        <div className="grid gap-4 py-10 md:grid-cols-3">
          {qas.map((x) => (
            <div key={x.q} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-gray-900">{x.q}</div>
              <div className="mt-1 text-sm text-gray-600">{x.a}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <Container>
        <div className="grid gap-6 py-10 md:grid-cols-4">
          <div>
            <div className="text-sm font-semibold text-gray-900">Aéreos Siempre en Conexión</div>
            <div className="mt-1 text-sm text-gray-600">El placer de volar y hacer negocios.</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Contacto</div>
            <div className="mt-1 text-sm text-gray-600">WhatsApp: <a className="text-green-600" href="https://wa.me/525641234567" target="_blank" rel="noreferrer">+52 56 4123 4567</a></div>
            <div className="text-sm text-gray-600">Correo: <a className="text-blue-600" href="mailto:solucionesaereas40@gmail.com">solucionesaereas40@gmail.com</a></div>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Empresa</div>
            <ul className="mt-1 space-y-1 text-sm text-gray-600">
              <li><Link to="/corporativo" className="hover:text-gray-900">Corporativo</Link></li>
              <li><Link to="/promociones" className="hover:text-gray-900">Promociones</Link></li>
              <li><Link to="/contacto" className="hover:text-gray-900">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Legal</div>
            <ul className="mt-1 space-y-1 text-sm text-gray-600">
              <li><Link to="/aviso-privacidad" className="hover:text-gray-900">Aviso de privacidad</Link></li>
              <li><Link to="/terminos" className="hover:text-gray-900">Términos</Link></li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}

// Pages
function Home() {
  return (
    <main>
      <Hero />
      <AirlinesStrip />
      <Benefits />
      <ModulesQuick />
      <FAQ />
    </main>
  );
}

function FlightsPage() {
  return (
    <div className="bg-white">
      <Container>
        <div className="grid gap-6 py-10 md:grid-cols-3">
          <div className="md:col-span-1">
            <div className="rounded-2xl border bg-white p-5 shadow-sm sticky top-24">
              <div className="text-lg font-semibold text-gray-900">Cotiza tu vuelo</div>
              <div className="mt-3"><SearchCard /></div>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-lg font-semibold text-gray-900">Resultados (demo)</div>
              <p className="mt-2 text-sm text-gray-600">En la siguiente versión, aquí mostraremos opciones y generaremos PDF/Excel para enviar al cliente.</p>
              <div className="mt-4 grid gap-3">
                {[1,2,3].map(i => (
                  <div key={i} className="flex items-center justify-between rounded-xl border p-4">
                    <div className="text-sm text-gray-800">MEX → CUN · 07:00 — 09:20 · Económica</div>
                    <div className="flex items-center gap-2">
                      <Badge>AM</Badge>
                      <Badge>Volaris</Badge>
                      <Badge>Viva</Badge>
                      <PrimaryButton>Solicitar</PrimaryButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

function HotelsPage() {
  return (
    <SimplePage title="Hoteles" subtitle="Reservas por ciudad y fecha. Enviamos propuesta personalizada.">
      <FormCityDate cta="Pedir cotización" />
    </SimplePage>
  );
}

function AutosPage() {
  return (
    <SimplePage title="Autos y transportación" subtitle="Autos, camionetas, sprinters y autobuses.">
      <FormCityDate cta="Cotizar transporte" includeType />
    </SimplePage>
  );
}

function CorporativoPage() {
  return (
    <SimplePage title="Corporativo y grupos" subtitle="Acuerdos, reportes y atención dedicada.">
      <ul className="list-inside list-disc text-sm text-gray-700">
        <li>Onboarding de empresa y políticas de viaje.</li>
        <li>Tarifas corporativas (cuando apliquen).</li>
        <li>Reportes y conciliación.</li>
        <li>Crédito sujeto a evaluación.</li>
      </ul>
      <div className="mt-4"><PrimaryButton to="/contacto">Agenda una llamada</PrimaryButton></div>
    </SimplePage>
  );
}

function PromosPage() {
  return (
    <SimplePage title="Promociones" subtitle="Campañas y tarifas especiales.">
      <div className="grid gap-3 sm:grid-cols-2">
        {["Vuelo redondo CDMX–CUN", "Tarifa corporativa AM", "Descuento grupos Viva"].map(x => (
          <div key={x} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-gray-900">{x}</div>
            <div className="mt-1 text-sm text-gray-600">Sujeto a disponibilidad y cambios sin previo aviso.</div>
            <div className="mt-3"><SecondaryButton to="/contacto">Solicitar</SecondaryButton></div>
          </div>
        ))}
      </div>
    </SimplePage>
  );
}

function ContactPage() {
  return (
    <SimplePage title="Contacto" subtitle="Escríbenos por WhatsApp o correo.">
      <div className="grid gap-3">
        <a className="text-green-600 underline" href="https://wa.me/525641234567" target="_blank" rel="noreferrer">WhatsApp directo</a>
        <a className="text-blue-600 underline" href="mailto:solucionesaereas40@gmail.com">solucionesaereas40@gmail.com</a>
        <div className="text-xs text-gray-500">Horario: Lun–Dom 24/7</div>
      </div>
    </SimplePage>
  );
}

function LegalPage({ title }) {
  return (
    <SimplePage title={title} subtitle="Contenido de ejemplo.">
      <p className="text-sm text-gray-700">Este texto es un placeholder. Sustituir por el documento legal correspondiente.</p>
    </SimplePage>
  );
}

function SimplePage({ title, subtitle, children }) {
  return (
    <div className="bg-white">
      <Container>
        <div className="py-10">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-gray-600">{subtitle}</p>}
          </div>
          <div className="grid gap-4">
            {children}
          </div>
        </div>
      </Container>
    </div>
  );
}

function FormCityDate({ cta = "Enviar", includeType = false }) {
  const [f, setF] = useState({ ciudad: "", llegada: "", salida: "", tipo: "Auto" });
  const onChange = (e) => setF({ ...f, [e.target.name]: e.target.value });
  return (
    <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Ciudad</label>
        <input name="ciudad" value={f.ciudad} onChange={onChange} placeholder="Cancún" className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Llegada</label>
        <input type="date" name="llegada" value={f.llegada} onChange={onChange} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500">Salida</label>
        <input type="date" name="salida" value={f.salida} onChange={onChange} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300" />
      </div>
      {includeType && (
        <div className="grid gap-2">
          <label className="text-xs text-gray-500">Tipo</label>
          <select name="tipo" value={f.tipo} onChange={onChange} className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300">
            <option>Auto</option>
            <option>Van</option>
            <option>Sprinter</option>
            <option>Autobús</option>
          </select>
        </div>
      )}
      <div className="lg:col-span-4">
        <PrimaryButton type="button">{cta}</PrimaryButton>
      </div>
    </form>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/vuelos" element={<FlightsPage />} />
      <Route path="/hoteles" element={<HotelsPage />} />
      <Route path="/autos" element={<AutosPage />} />
      <Route path="/corporativo" element={<CorporativoPage />} />
      <Route path="/promociones" element={<PromosPage />} />
      <Route path="/contacto" element={<ContactPage />} />
      <Route path="/aviso-privacidad" element={<LegalPage title="Aviso de privacidad" />} />
      <Route path="/terminos" element={<LegalPage title="Términos y condiciones" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-gray-900">
        <TopBar />
        <Header />
        <AppRoutes />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
