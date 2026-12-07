import { lazy, Suspense, useState } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  CheckCheck,
  ChevronDown,
  CircleCheck,
  Crosshair,
  Factory,
  Filter,
  Menu,
  Minus,
  Package,
  Plus,
  Rotate3D,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import hero from "@/assets/hero.png.asset.json";
import torque from "@/assets/torque.webp.asset.json";
import sockets from "@/assets/sockets.webp.asset.json";
import { products, filterProducts, totals, euro, type CartLine, type Product } from "./catalog";
const ToolScene = lazy(() => import("./ToolScene"));
export type PageMode = "home" | "catalog" | "finder" | "trolley" | "about";
const nav = [
  { to: "/werkzeuge", label: "Werkzeuge" },
  { to: "/din-iso-finder", label: "DIN/ISO Finder" },
  { to: "/werkstattwagen", label: "Werkstattwagen" },
  { to: "/ueber-gedore", label: "Über GEDORE" },
] as const;
export default function Storefront({ mode = "home" }: { mode?: PageMode }) {
  const [category, setCategory] = useState(
    mode === "trolley" ? "Werkstatteinrichtung" : "Alle Werkzeuge",
  );
  const [standard, setStandard] = useState("");
  const [series, setSeries] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [show3d, setShow3d] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState("");
  const [promoError, setPromoError] = useState(false);
  const [added, setAdded] = useState("");
  const [orders, setOrders] = useState<{ number: string; total: number; count: number }[]>([]);
  const filtered = filterProducts(category, standard, series, search);
  const amount = totals(cart, promo);
  const count = cart.reduce((n, l) => n + l.quantity, 0);
  function add(p: Product) {
    setCart((prev) =>
      prev.some((l) => l.id === p.id)
        ? prev.map((l) => (l.id === p.id ? { ...l, quantity: l.quantity + 1 } : l))
        : [...prev, { id: p.id, quantity: 1 }],
    );
    setAdded(p.id);
    window.setTimeout(() => setAdded(""), 1600);
  }
  function quantity(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((l) => (l.id === id ? { ...l, quantity: l.quantity + delta } : l))
        .filter((l) => l.quantity > 0),
    );
  }
  function checkout() {
    if (!cart.length) return;
    setOrders((prev) => [
      { number: `GED-2026-${8841 + prev.length}`, total: amount.total, count },
      ...prev,
    ]);
    setCart([]);
    setCartOpen(false);
    setConfirm(true);
    setPromo("");
    setPromoInput("");
  }
  function catalog() {
    document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
  }
  const isHome = mode === "home";
  return (
    <div className="storefront">
      <div className="utility-bar">
        <div className="page-width flex items-center justify-between">
          <span>
            <ShieldCheck size={13} /> Deutsche Werkzeugqualität seit 1919
          </span>
          <span className="utility-right">Präzision. Leidenschaft. GEDORE.</span>
          <span>
            <span className="flag">▰</span> Deutschland <ChevronDown size={11} />
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="page-width header-inner">
          <Link to="/" className="brand" aria-label="GEDORE Startseite">
            <span className="brand-mark">
              <Wrench />
            </span>
            GEDORE
            <span className="brand-rule" />
          </Link>
          <nav className="desktop-nav">
            {nav.map((n) => (
              <Button asChild variant="ghost" key={n.to}>
                <Link to={n.to} activeProps={{ className: "nav-active" }}>
                  {n.label}
                  {n.to === "/werkzeuge" && <ChevronDown size={12} />}
                </Link>
              </Button>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              variant="ghost"
              size="icon"
              title="Werkzeuge suchen"
              aria-label="Werkzeuge suchen"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title="Meine Demo-Bestellungen"
              aria-label="Meine Demo-Bestellungen"
              onClick={() => setHistoryOpen(true)}
            >
              <Package />
            </Button>
            <div className="header-divider" />
            <Button
              variant="ghost"
              size="icon"
              className="cart-trigger"
              aria-label={`Warenkorb (${count})`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag />
              <span className="cart-count">{count}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label="Menü öffnen"
              onClick={() => setMobileNav(!mobileNav)}
            >
              {mobileNav ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {mobileNav && (
          <nav className="mobile-nav">
            {nav.map((n) => (
              <Button asChild variant="ghost" key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </Button>
            ))}
          </nav>
        )}
        {searchOpen && (
          <div className="header-search page-width">
            <Search size={18} />
            <input
              autoFocus
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                catalog();
              }}
              placeholder="Werkzeug oder Artikelnummer suchen …"
              aria-label="Produktsuche"
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Suche schließen"
              onClick={() => setSearchOpen(false)}
            >
              <X />
            </Button>
          </div>
        )}
      </header>
      {isHome && (
        <>
          <section className="hero">
            <img
              className="hero-image"
              src={hero.url}
              alt="Verchromter Drehmomentschlüssel mit blauem Präzisionsgriff"
            />
            <div className="hero-grain" />
            <div className="page-width hero-content">
              <div className="eyebrow">
                <span /> FÜR MACHER. SEIT 1919.
              </div>
              <h1>
                Kompromisslose
                <br />
                Präzision.
                <br />
                <span>Für Ihre Werkstatt.</span>
              </h1>
              <p>
                GEDORE Automotive Tools. Entwickelt für Kfz-Profis
                <br className="desktop-break" /> und leidenschaftliche Schrauber. Gemacht, um zu
                bleiben.
              </p>
              <div className="hero-buttons">
                <Button size="lg" onClick={catalog}>
                  Katalog entdecken <ArrowRight />
                </Button>
                <Button size="lg" variant="outline" onClick={() => setShow3d(true)}>
                  <Rotate3D /> 3D-Werkzeug ansehen
                </Button>
              </div>
              <div className="hero-proof">
                <span>
                  <CircleCheck /> Made in Germany
                </span>
                <i />
                <span>
                  <ShieldCheck /> DIN/ISO zertifiziert
                </span>
              </div>
            </div>
            <div className="hero-annotation">
              <span className="annotation-point" />
              <div>
                <span className="font-mono">TORCOFIX K · 1/2″</span>
                <strong>Präzision, die man spürt.</strong>
                <span className="font-mono annotation-spec">40–200 Nm / ±3% Genauigkeit</span>
              </div>
            </div>
            <div className="hero-bottom">
              <span className="font-mono">01 / 03</span>
              <div>
                <span className="active" />
                <span />
                <span />
              </div>
              <span>
                ENGINEERED IN REMSCHEID <ArrowDownIcon />
              </span>
            </div>
          </section>
          <section className="trust-strip">
            <div className="page-width trust-grid">
              <div>
                <Factory />
                <span>
                  <strong>Über 100 Jahre Erfahrung</strong>
                  <small>Deutsche Ingenieurskunst seit 1919</small>
                </span>
              </div>
              <div>
                <ShieldCheck />
                <span>
                  <strong>Geprüfte Präzision</strong>
                  <small>Qualität nach DIN & ISO</small>
                </span>
              </div>
              <div>
                <Truck />
                <span>
                  <strong>Bereit für Ihre Werkstatt</strong>
                  <small>Schneller Versand aus Deutschland</small>
                </span>
              </div>
              <div>
                <Wrench />
                <span>
                  <strong>Ein Werkzeug. Ein Leben lang.</strong>
                  <small>Service, auf den Sie zählen können</small>
                </span>
              </div>
            </div>
          </section>
          <section className="series-section page-width">
            <div className="section-heading">
              <div>
                <div className="eyebrow">ZWEI LINIEN. EIN ANSPRUCH.</div>
                <h2>Das richtige Werkzeug. Für Ihren Anspruch.</h2>
              </div>
              <span className="subtle">Qualität kennt keine Kompromisse.</span>
            </div>
            <div className="series-grid">
              <div className="series-panel blue-series">
                <div className="series-copy">
                  <span className="series-wordmark">GEDORE</span>
                  <span className="series-label">DAS ORIGINAL.</span>
                  <h3>Für die höchsten Ansprüche.</h3>
                  <p>
                    Maximale Belastbarkeit. Absolute Präzision.
                    <br />
                    Das Werkzeug für echte Profis.
                  </p>
                  <Button
                    variant="link"
                    onClick={() => {
                      setSeries("blue");
                      catalog();
                    }}
                  >
                    GEDORE entdecken <ArrowRight />
                  </Button>
                </div>
                <img src={torque.url} alt="GEDORE Blue Drehmomentschlüssel" />
              </div>
              <div className="series-panel red-series">
                <div className="series-copy">
                  <span className="series-wordmark">
                    GEDORE <em>red</em>
                  </span>
                  <span className="series-label">SMART. STARK. ZUVERLÄSSIG.</span>
                  <h3>Große Leistung. Smarte Wahl.</h3>
                  <p>
                    Durchdachte Werkzeuge für jeden Tag.
                    <br />
                    Für alle, die selbst anpacken.
                  </p>
                  <Button
                    variant="link"
                    onClick={() => {
                      setSeries("red");
                      catalog();
                    }}
                  >
                    GEDORE red entdecken <ArrowRight />
                  </Button>
                </div>
                <img src={sockets.url} alt="Vielseitiger Steckschlüssel-Satz" />
              </div>
            </div>
          </section>
        </>
      )}
      {mode === "about" ? (
        <section className="heritage page-width">
          <div className="eyebrow">MADE IN REMSCHEID</div>
          <h1>
            GEDORE.
            <br />
            Qualität seit 1919.
          </h1>
          <p>
            Was mit einer kleinen Schmiede begann, steht heute für Werkzeuge, auf die Profis
            vertrauen. Präzision, Verantwortung und kompromisslose Qualität verbinden Generationen
            von Machern.
          </p>
          <div className="heritage-grid">
            <div>
              <Factory />
              <h2>100+ Jahre Schmiedekunst</h2>
              <p>Deutsche Ingenieurskunst. Für die tägliche Arbeit und die nächste Generation.</p>
            </div>
            <div>
              <ShieldCheck />
              <h2>DIN/ISO Qualität</h2>
              <p>
                Werkzeuge mit klaren technischen Standards und einem hohen Anspruch an Präzision.
              </p>
            </div>
            <div>
              <Wrench />
              <h2>Garantie & Kalibrierservice</h2>
              <p>Ein verlässlicher Partner über den Kauf hinaus.</p>
            </div>
          </div>
        </section>
      ) : (
        <section
          id="katalog"
          className={`catalog-section page-width ${!isHome ? "standalone-catalog" : ""}`}
        >
          <div className="section-heading">
            <div>
              <div className="eyebrow">WERKZEUGE MIT CHARAKTER.</div>
              <h2>
                {mode === "finder"
                  ? "Ihr DIN/ISO Werkzeugfinder."
                  : mode === "trolley"
                    ? "Ordnung. Auf Profi-Niveau."
                    : "Ihre Werkstatt. Ihr Werkzeug."}
              </h2>
              <p className="section-subtitle">
                Präzision bis ins Detail – entdecken Sie unsere Automotive-Favoriten.
              </p>
            </div>
            <span className="catalog-count">
              {filtered.length} Werkzeuge <SlidersHorizontal size={16} />
            </span>
          </div>
          <div className="filter-bar">
            <div className="category-filter">
              <Filter size={15} />
              <select
                aria-label="Kategorie"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {[
                  "Alle Werkzeuge",
                  "Drehmoment",
                  "Steckschlüssel",
                  "Schraubenschlüssel",
                  "Werkstatteinrichtung",
                  "Spezialwerkzeuge",
                ].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="standard-filters">
              <span className="filter-label">NORM</span>
              {["DIN 3113", "DIN EN ISO 6789", "DIN 3122", "VDE 1000V"].map((s) => (
                <Button
                  key={s}
                  size="sm"
                  variant={standard === s ? "default" : "outline"}
                  className="standard-chip"
                  aria-pressed={standard === s}
                  onClick={() => setStandard(standard === s ? "" : s)}
                >
                  {s}
                </Button>
              ))}
            </div>
            <div className="series-toggle" aria-label="Werkzeuglinie">
              {[
                { value: "all", label: "Alle" },
                { value: "blue", label: "GEDORE" },
                { value: "red", label: "red" },
              ].map((s) => (
                <Button
                  key={s.value}
                  variant="ghost"
                  size="sm"
                  className={`${series === s.value ? "selected" : ""} ${s.value === "red" ? "red-label" : ""}`}
                  aria-pressed={series === s.value}
                  onClick={() => setSeries(s.value)}
                >
                  {s.label}
                </Button>
              ))}
            </div>
          </div>
          {search && (
            <div className="search-result">
              Suche: „{search}“{" "}
              <Button
                variant="ghost"
                size="icon"
                aria-label="Suche zurücksetzen"
                onClick={() => setSearch("")}
              >
                <X />
              </Button>
            </div>
          )}
          <motion.div layout className="product-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.article
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="product-card"
                >
                  <div className="product-photo">
                    {p.badge && <span className="product-badge">{p.badge}</span>}
                    <img src={p.image} alt={p.name} loading="lazy" />
                    <span className={`product-line ${p.series === "red" ? "is-red" : ""}`}>
                      GEDORE{p.series === "red" ? " red" : ""}
                    </span>
                  </div>
                  <div className="product-info">
                    <div className="product-meta">
                      <span>ART.-NR. {p.id}</span>
                      <span>{p.standard}</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p className="product-spec">{p.spec}</p>
                    <div className="product-buy">
                      <div>
                        <strong>{euro(p.price)}</strong>
                        <small>inkl. 19% MwSt.</small>
                      </div>
                      <Button
                        className="add-button"
                        aria-label={`${p.name} in den Warenkorb`}
                        onClick={() => add(p)}
                        variant={added === p.id ? "secondary" : "default"}
                      >
                        {added === p.id ? <Check /> : <Plus />}
                        <span>{added === p.id ? "Hinzugefügt" : "In den Warenkorb"}</span>
                      </Button>
                    </div>
                    <span className="availability">
                      <span /> Auf Lager · in 2–4 Werktagen bei Ihnen
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          {!filtered.length && (
            <div className="empty-results">
              <Search />
              <h3>Kein passendes Werkzeug gefunden.</h3>
              <Button
                variant="outline"
                onClick={() => {
                  setCategory("Alle Werkzeuge");
                  setStandard("");
                  setSeries("all");
                  setSearch("");
                }}
              >
                Filter zurücksetzen
              </Button>
            </div>
          )}
          <div className="catalog-bottom">
            <span>
              <ShieldCheck size={16} /> Echte Qualität. Für echte Arbeit.
            </span>
            <span className="font-mono">GEDORE AUTOMOTIVE / AUSWAHL 2026</span>
          </div>
        </section>
      )}
      <footer className="site-footer">
        <div className="page-width footer-top">
          <div>
            <Link to="/" className="footer-brand">
              GEDORE<span>TOOLS FOR LIFE.</span>
            </Link>
            <p>
              Für alle, die nicht nur arbeiten.
              <br />
              Sondern etwas erschaffen.
            </p>
          </div>
          <div>
            <Factory />
            <strong>100+ Jahre Schmiedekunst</strong>
            <span>Tradition trifft Präzision.</span>
          </div>
          <div>
            <ShieldCheck />
            <strong>DIN/ISO zertifizierte Qualität</strong>
            <span>Vertrauen in jedes Detail.</span>
          </div>
          <div>
            <Wrench />
            <strong>Garantie & Kalibrierservice</strong>
            <span>Wir bleiben an Ihrer Seite.</span>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 GEDORE · Unabhängiges Markenkonzept. Kein offizieller Shop.</span>
          <span>Demo-Shop · Keine echten Zahlungen oder Lieferungen.</span>
        </div>
      </footer>
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="shop-drawer">
          <SheetTitle>
            Ihr Warenkorb <span className="text-muted-foreground">({count})</span>
          </SheetTitle>
          <SheetDescription>
            Ihr nächstes Projekt beginnt mit dem richtigen Werkzeug.
          </SheetDescription>
          <div className="cart-lines">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={40} />
                <h3>Bereit für Ihr nächstes Projekt?</h3>
                <p>Ihr Warenkorb ist noch leer.</p>
                <Button
                  onClick={() => {
                    setCartOpen(false);
                    catalog();
                  }}
                >
                  Werkzeuge entdecken <ArrowRight />
                </Button>
              </div>
            ) : (
              cart.map((line) => {
                const p = products.find((p) => p.id === line.id);
                if (!p) return null;
                return (
                  <div className="cart-line" key={p.id}>
                    <img src={p.image} alt={p.name} />
                    <div className="cart-line-info">
                      <strong>{p.name}</strong>
                      <small className="font-mono">{p.spec}</small>
                      <div className="quantity-control">
                        <Button
                          size="icon"
                          variant="outline"
                          aria-label={`${p.name} Menge verringern`}
                          onClick={() => quantity(p.id, -1)}
                        >
                          <Minus />
                        </Button>
                        <span>{line.quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          aria-label={`${p.name} Menge erhöhen`}
                          onClick={() => quantity(p.id, 1)}
                        >
                          <Plus />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`${p.name} entfernen`}
                          onClick={() => setCart((prev) => prev.filter((l) => l.id !== p.id))}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                      <b>{euro(p.price * line.quantity)}</b>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          {cart.length > 0 && (
            <div className="cart-summary">
              <div className="promo-field">
                <input
                  aria-label="Gutscheincode"
                  value={promoInput}
                  placeholder="Gutscheincode"
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <Button
                  variant="outline"
                  onClick={() => {
                    const valid = promoInput.trim().toUpperCase() === "WERKSTATT10";
                    setPromoError(!valid);
                    setPromo(valid ? "WERKSTATT10" : "");
                  }}
                >
                  Anwenden
                </Button>
              </div>
              {promoError && (
                <p className="text-destructive text-sm">Dieser Gutscheincode ist nicht gültig.</p>
              )}
              {promo && (
                <p className="promo-success">
                  <Check size={14} /> WERKSTATT10 – 10% Rabatt angewendet
                </p>
              )}
              <div>
                <span>Zwischensumme</span>
                <b>{euro(amount.subtotal)}</b>
              </div>
              {amount.discount > 0 && (
                <div>
                  <span>Werkstatt-Rabatt (10%)</span>
                  <b>−{euro(amount.discount)}</b>
                </div>
              )}
              <div>
                <span>Versand (Demo)</span>
                <b>Kostenlos</b>
              </div>
              <div className="total-line">
                <strong>Gesamtsumme</strong>
                <strong>{euro(amount.total)}</strong>
              </div>
              <div className="vat-line">
                <span>Enthaltene MwSt. (19%)</span>
                <span>{euro(amount.vat)}</span>
              </div>
              <Button size="lg" className="w-full" onClick={checkout}>
                Demo-Bestellung abschließen <ArrowRight />
              </Button>
              <small>Simulation · Keine Zahlung erforderlich</small>
            </div>
          )}
        </SheetContent>
      </Sheet>
      <Sheet open={historyOpen} onOpenChange={setHistoryOpen}>
        <SheetContent className="shop-drawer">
          <SheetTitle>Meine Demo-Bestellungen</SheetTitle>
          <SheetDescription>Ihre Werkzeuge. Auf dem Weg zum nächsten Projekt.</SheetDescription>
          <div className="order-list">
            {orders.map((o) => (
              <div className="order-card" key={o.number}>
                <Package />
                <span className="font-mono">#{o.number}</span>
                <h3>
                  {o.count} Werkzeuge · {euro(o.total)}
                </h3>
                <span className="status">
                  <span /> In Vorbereitung im Werk Remscheid
                </span>
                <p>Voraussichtliche Lieferung: 2–4 Werktage</p>
              </div>
            ))}
            <div className="order-card historical">
              <CheckCheck />
              <span className="font-mono">#GED-2026-8802 · MUSTERBESTELLUNG</span>
              <h3>Steckschlüssel-Satz · 249,90 €</h3>
              <span className="status">
                <Truck size={14} /> Versandbereit
              </span>
              <p>Demonstration des Bestellstatus</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent className="confirmation">
          <div className="confirmation-icon">
            <Check />
          </div>
          <DialogTitle>Präzision ist unterwegs.</DialogTitle>
          <DialogDescription>Ihre Demo-Bestellung wurde erfolgreich aufgenommen.</DialogDescription>
          <span className="order-number font-mono">BESTELLNUMMER #{orders[0]?.number}</span>
          <div className="delivery-note">
            <Truck />
            <span>
              <strong>In 2–4 Werktagen bei Ihnen</strong>
              <small>Simulierter Versand aus Remscheid</small>
            </span>
          </div>
          <Button
            onClick={() => {
              setConfirm(false);
              setHistoryOpen(true);
            }}
          >
            Meine Demo-Bestellungen <ArrowRight />
          </Button>
          <p className="text-xs text-muted-foreground">
            Keine echte Bestellung. Keine Zahlung. Nur ein Vorgeschmack.
          </p>
        </DialogContent>
      </Dialog>
      <Dialog open={show3d} onOpenChange={setShow3d}>
        <DialogContent className="showcase-dialog">
          <div className="eyebrow">PRÄZISION AUS JEDER PERSPEKTIVE.</div>
          <DialogTitle>TORCOFIX K</DialogTitle>
          <DialogDescription>Drehmomentschlüssel · 40–200 Nm · 1/2″</DialogDescription>
          <ClientOnly fallback={<div className="scene-loading">Werkzeug wird geladen …</div>}>
            <Suspense fallback={<div className="scene-loading">Werkzeug wird geladen …</div>}>
              <ToolScene />
            </Suspense>
          </ClientOnly>
          <div className="hotspot-row">
            <details>
              <summary>
                <Crosshair size={16} /> Material
              </summary>
              <p>Chrom-Vanadium-Stahl 31CrV3</p>
            </details>
            <details>
              <summary>
                <Crosshair size={16} /> Genauigkeit
              </summary>
              <p>±3% Auslösegenauigkeit</p>
            </details>
            <details>
              <summary>
                <Crosshair size={16} /> Norm
              </summary>
              <p>DIN EN ISO 6789</p>
            </details>
          </div>
          <span className="text-xs text-muted-foreground">
            Repräsentatives 3D-Modell · keine exakte Produktabbildung
          </span>
        </DialogContent>
      </Dialog>
    </div>
  );
}
function ArrowDownIcon() {
  return <ArrowUpRight size={12} />;
}
