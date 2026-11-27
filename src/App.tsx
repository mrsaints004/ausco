import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Menu,
  X,
  Plus,
  Minus,
  ShoppingBag,
  Phone,
  MapPin,
  Mail,
  Check,
  ChevronDown,
  ChevronRight,
  Wrench,
  Disc3,
  PackageCheck,
  SlidersHorizontal,
  MessageCircle,
  Globe2,
  Copy,
  Trash2,
  Download,
  CheckCheck,
} from "lucide-react";
import { products, categories, contact, locations, whatsappLink } from "./data";
import type { Product, ProductPhoto, Category } from "./data";

type QuoteItem = { id: string; quantity: number };
type ShopContextType = {
  items: QuoteItem[];
  add: (id: string, quantity?: number) => void;
  setQuantity: (id: string, n: number) => void;
  openQuote: () => void;
  openSearch: () => void;
  notify: (message: string, showEnquiry?: boolean) => void;
};
const ShopContext = createContext<ShopContextType>(null!);
const useShop = () => useContext(ShopContext);
function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow ${light ? "light" : ""}`}>
      <span />
      {children}
    </p>
  );
}
function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand ${footer ? "brand-footer" : ""}`}
      to="/"
      aria-label="Ausco Ventures International home"
    >
      <img src="/images/ausco-mark.webp" alt="" width="56" height="50" />
      <span>
        AUSCO<span className="brand-ventures">VENTURES INTERNATIONAL</span>
      </span>
    </Link>
  );
}
function Header() {
  const { items, openQuote, openSearch } = useShop();
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  useEffect(() => setMenu(false), [location.pathname, location.hash]);
  const total = items.reduce((s, i) => s + i.quantity, 0);
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Built for the road. Ready for the job.</span>
          <div>
            <span className="top-locations">
              <MapPin size={13} /> Lagos & Nnewi, Nigeria
            </span>
            <a href={`tel:${contact.phone}`}>
              <Phone size={13} />
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/products">Our products</NavLink>
            <Link to="/#brands">Our brands</Link>
            <Link to="/#about">About Ausco</Link>
            <NavLink to="/contact">Find us</NavLink>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button"
              onClick={openSearch}
              aria-label="Search products"
            >
              <Search size={21} />
            </button>
            <button className="quote-header" onClick={openQuote}>
              <ShoppingBag size={18} />
              <span>My enquiry</span>
              <b>{total}</b>
            </button>
            <button
              className="icon-button menu-button"
              onClick={() => setMenu(!menu)}
              aria-expanded={menu}
              aria-label={menu ? "Close navigation" : "Open navigation"}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav container" aria-label="Mobile navigation">
            <Link to="/">Home</Link>
            <Link to="/products">Our products</Link>
            <Link to="/#brands">Our brands</Link>
            <Link to="/#about">About Ausco</Link>
            <Link to="/contact">Find us</Link>
            <a href={`tel:${contact.phone}`}>Call {contact.phoneDisplay}</a>
          </nav>
        )}
      </header>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand footer />
          <p>
            The right tyres. The right tools.
            <br />
            Motorcycle tyres and workshop supplies.
          </p>
          <div className="footer-contact-icons">
            <a href={`tel:${contact.phone}`} aria-label="Call Ausco">
              <Phone size={19} />
            </a>
            <a href={`mailto:${contact.email}`} aria-label="Email Ausco">
              <Mail size={19} />
            </a>
            <a
              href={whatsappLink(
                "Hello Ausco, I would like to make a product enquiry.",
              )}
              target="_blank"
              rel="noreferrer"
              aria-label="Enquire on WhatsApp"
            >
              <MessageCircle size={19} />
            </a>
          </div>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/products?category=Tyres">Tyres</Link>
          <Link to="/products">Hand tools</Link>
          <Link to="/products?category=Carpentry">Carpentry tools</Link>
          <Link to="/products?category=Tool+sets">Mechanical tool sets</Link>
        </div>
        <div>
          <h3>Visit Ausco</h3>
          <Link to="/contact#head-office">Lagos head office</Link>
          <Link to="/contact#our-shop">Aspamda shop</Link>
          <Link to="/contact#nnewi-branch">Nnewi branch</Link>
          <Link to="/#about">About the business</Link>
        </div>
        <div className="footer-talk">
          <h3>Let’s talk</h3>
          <a className="footer-phone" href={`tel:${contact.phone}`}>
            {contact.phoneDisplay}
          </a>
          <a href={`tel:${contact.secondPhone}`}>
            {contact.secondPhoneDisplay}
          </a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p>Lagos & Anambra, Nigeria</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} Ausco Ventures International. All rights
          reserved.
        </p>
        <p>Lagos · Nnewi · Nigeria</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
function ProductImage({
  product,
  large = false,
  photo,
}: {
  product: Product;
  large?: boolean;
  photo?: ProductPhoto;
}) {
  return (
    <div
      className={`product-photo ${product.photograph ? "photograph" : product.studio ? "studio" : "source-photo"} ${large ? "large" : ""}`}
    >
      <img
        src={photo?.src ?? product.image}
        alt={photo?.alt ?? product.gallery?.[0]?.alt ?? product.name}
        style={{ objectPosition: photo?.position ?? product.imagePosition }}
        loading="lazy"
        decoding="async"
      />
      {product.note && <span className="image-note">Illustrative image</span>}
    </div>
  );
}
function ProductCard({ product }: { product: Product }) {
  const { add } = useShop();
  return (
    <article className="product-card">
      <Link
        to={`/products/${product.id}`}
        className="product-image-link"
        aria-label={`View ${product.name}`}
      >
        <ProductImage product={product} />
        <span className="quick-view">
          View product <Plus size={16} />
        </span>
        {product.category === "Tool sets" && (
          <span className="product-tag">WORKSHOP ESSENTIAL</span>
        )}
      </Link>
      <div className="product-card-info">
        <span className="product-category">{product.category}</span>
        <h3>
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-card-bottom">
          <span>Enquire for pricing</span>
          <button
            onClick={() => add(product.id)}
            className="add-product"
            aria-label={`Add ${product.name} to enquiry`}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}
function Home() {
  const { openQuote } = useShop();
  const [faq, setFaq] = useState<number | null>(0);
  const faqs = [
    [
      "How do I place an order?",
      "Browse the catalogue, add the items you need to your enquiry list, and send the list to our team on WhatsApp or by email. We’ll help confirm availability, sizes and pricing before you order.",
    ],
    [
      "Which tyre size do I need?",
      "Check the size marked on the sidewall of your current tyre, and tell us whether it is for a motorcycle or tricycle. Share this information with our team so we can help you find a suitable option.",
    ],
    [
      "Can I enquire about bulk quantities?",
      "Yes. Add your products and quantities to an enquiry, and tell us if you are buying for a shop, workshop or business. Our team can discuss the available supply options with you.",
    ],
    [
      "Where can I see the products?",
      "Visit our shop at Zone F2, Shops 49, 50, 69 and 70 in Aspamda Trade Fair Complex, Lagos, or our branch at Zone 19, Shops 95–100 in Nkwo Nnewi Main Market, Anambra. Call before your visit to confirm availability.",
    ],
  ];
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow>TYRES, TOOLS & AUTO ESSENTIALS</Eyebrow>
            <h1>
              KEEP MOVING.
              <br />
              BUILD <span>BETTER.</span>
            </h1>
            <p>
              Motorcycle and tricycle tyres, hand tools,
              <br className="desktop-break" /> and workshop supplies in Lagos
              and Nnewi.
            </p>
            <div className="hero-ctas">
              <Link to="/products" className="button button-red">
                Explore our products <ShoppingBag size={17} />
              </Link>
              <a className="text-link" href={`tel:${contact.phone}`}>
                Talk to our team <Phone size={16} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-symbol">
                <CheckCheck size={22} />
              </div>
              <p>
                Tyres, hand tools & workshop supplies.
                <span>Serving riders, workshops & businesses.</span>
              </p>
            </div>
          </motion.div>
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <img
              className="hero-main-image"
              src="/images/tyres-and-tools-hero.webp"
              alt="Motorcycle tyres, chrome workshop tools and red-grip pliers in a studio display"
              fetchPriority="high"
            />
            <div className="art-label">
              <span className="art-label-line" />
              PURPOSE IN EVERY PART.
            </div>
            <span className="art-side-label">AUSCO VENTURES INTERNATIONAL</span>
            <div className="art-bottom">
              <span>
                FOR EVERY MILE.
                <br />
                <b>FOR EVERY JOB.</b>
              </span>
              <span className="art-seal">
                <Disc3 size={27} />
              </span>
            </div>
          </motion.div>
        </div>
        <div className="container assurance-strip">
          <div>
            <Disc3 />
            <span>
              Two & three-wheel tyres
              <small>Motorcycle & tricycle options</small>
            </span>
          </div>
          <div>
            <Wrench />
            <span>
              Tools for the trade
              <small>Individual tools & complete sets</small>
            </span>
          </div>
          <div>
            <PackageCheck />
            <span>
              Retail & trade enquiries
              <small>Individual & bulk quantities</small>
            </span>
          </div>
          <div>
            <MapPin />
            <span>
              Lagos & Nnewi<small>Head office, shop & branch</small>
            </span>
          </div>
        </div>
      </section>
      <section id="brands" className="brands-section">
        <div className="container brands-inner">
          <p>
            OUR TYRE BRANDS.
            <br />
            <b>FOUR BRANDS TO CHOOSE FROM.</b>
          </p>
          <div className="brand-wordmarks">
            <Link to="/products?q=Apollo" className="apollo">
              apollo<span>TYRES</span>
            </Link>
            <Link to="/products?q=Ausco" className="ausco-tyres">
              AUSCO<span>TYRES</span>
            </Link>
            <Link to="/products?q=Giant" className="giant">
              <Globe2 size={31} />
              <span>
                GIANT MOON<small>TYRES</small>
              </span>
            </Link>
            <Link to="/products?q=Mecho" className="mecho">
              MECHO<span>TYRES</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section category-section">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Eyebrow>SHOP BY CATEGORY</Eyebrow>
              <h2>Tyres, tools & workshop supplies.</h2>
            </div>
            <Link to="/products" className="text-link">
              Explore the catalogue <Plus size={17} />
            </Link>
          </Reveal>
          <div className="category-grid">
            <Reveal className="category-tile tyres-tile">
              <Link to="/products?category=Tyres">
                <img
                  src="/images/products/ausco-tyres-display.webp"
                  alt="Motorcycle and tricycle tyres on display at Ausco"
                  loading="lazy"
                />
                <span className="category-top">THE ROAD STARTS HERE</span>
                <div>
                  <span>
                    <h3>
                      Tyres that
                      <br />
                      keep you moving.
                    </h3>
                    <p>Motorcycle & tricycle tyres</p>
                  </span>
                  <span className="category-circle">
                    <Plus />
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal className="category-tile tools-tile">
              <Link to="/products?category=Tool+sets">
                <img
                  src="/images/mechanics-tool-case-studio.webp"
                  alt="Open mechanics tool case with sockets, ratchets and spanners"
                  loading="lazy"
                />
                <span className="category-top">MECHANICAL TOOLS & SETS</span>
                <div>
                  <span>
                    <h3>
                      Ready for
                      <br />
                      the real work.
                    </h3>
                    <p>Mechanical tools & complete sets</p>
                  </span>
                  <span className="category-circle">
                    <Plus />
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal className="category-tile hand-tile">
              <Link to="/products?category=Screwdrivers">
                <div className="category-source">
                  <img
                    src="/images/screwdrivers-studio.webp"
                    alt="Yellow and black handle screwdrivers"
                    loading="lazy"
                  />
                </div>
                <span className="category-top">EVERY DETAIL MATTERS</span>
                <div>
                  <span>
                    <h3>
                      Get a grip.
                      <br />
                      Make your mark.
                    </h3>
                    <p>Screwdrivers, pliers & more</p>
                  </span>
                  <span className="category-circle">
                    <Plus />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section featured-section">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Eyebrow>FEATURED TOOLS</Eyebrow>
              <h2>Equip your workshop.</h2>
            </div>
            <Link className="text-link" to="/products">
              View all products <Plus size={17} />
            </Link>
          </Reveal>
          <div className="product-grid featured-grid">
            {products
              .filter((p) => p.featured)
              .map((p) => (
                <Reveal key={p.id}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
          </div>
          <p className="catalogue-footnote">
            Contact our team for product sizes, availability and pricing.
          </p>
        </div>
      </section>
      <section className="about-section" id="about">
        <div className="container about-grid">
          <Reveal className="about-visual with-shop-photo">
            <img
              src="/images/products/ausco-ventures-shopfront.webp"
              alt="Ausco Ventures International shopfront with tyre displays and the business sign"
              loading="lazy"
            />
            <div className="about-visual-caption">
              <span>AUSCO VENTURES</span>
              <b>INTERNATIONAL.</b>
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <Eyebrow>ABOUT AUSCO</Eyebrow>
            <h2>
              Your work matters.
              <br />
              So does your supplier.
            </h2>
            <p>
              Ausco Ventures International supplies motorcycle and tricycle
              tyres, hand tools and workshop equipment from our locations in
              Lagos and Nnewi.
            </p>
            <p>
              Our range includes Apollo, Ausco, Giant Moon and Mecho tyres,
              alongside spanners, screwdrivers, pliers, sockets and carpentry
              tools. We welcome enquiries from riders, tradespeople, retailers
              and workshops.
            </p>
            <div className="about-values">
              <div>
                <Check size={17} />
                <span>Motorcycle & tricycle tyre options.</span>
              </div>
              <div>
                <Check size={17} />
                <span>Hand tools, sockets & mechanical tool sets.</span>
              </div>
              <div>
                <Check size={17} />
                <span>Locations in Lagos & Nnewi.</span>
              </div>
            </div>
            <Link to="/contact" className="button button-dark">
              Visit Ausco <MapPin size={17} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="trade-section">
        <div className="container trade-inner">
          <Reveal>
            <Eyebrow light>FOR SHOPS, WORKSHOPS & BUSINESSES</Eyebrow>
            <h2>
              Buying for your business?
              <br />
              Request a trade quote.
            </h2>
            <p>
              Send your product list, quantities and location.
              <br />
              We’ll confirm availability and pricing.
            </p>
            <button className="button button-white" onClick={openQuote}>
              Start a trade enquiry <ShoppingBag size={17} />
            </button>
          </Reveal>
          <div className="trade-graphic" aria-hidden="true">
            <Wrench />
            <span>
              BUILT
              <br />
              FOR YOUR
              <br />
              <b>BUSINESS.</b>
            </span>
          </div>
        </div>
      </section>
      <section className="section locations-section">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Eyebrow>OUR LOCATIONS</Eyebrow>
              <h2>Visit us in Lagos or Nnewi.</h2>
            </div>
            <Link to="/contact" className="text-link">
              All locations & contact <MapPin size={17} />
            </Link>
          </Reveal>
          <LocationCards />
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-grid">
          <Reveal>
            <Eyebrow>ORDERING & PRODUCT ENQUIRIES</Eyebrow>
            <h2>
              How can we
              <br />
              help you?
            </h2>
            <p>Need a hand with something else?</p>
            <a href={`tel:${contact.phone}`} className="text-link">
              Speak with our team <Phone size={16} />
            </a>
          </Reveal>
          <div className="faq-list">
            {faqs.map(([q, a], i) => (
              <div className={`faq-item ${faq === i ? "is-open" : ""}`} key={q}>
                <button
                  aria-expanded={faq === i}
                  aria-controls={`faq-${i}`}
                  onClick={() => setFaq(faq === i ? null : i)}
                >
                  {q}
                  {faq === i ? <Minus size={19} /> : <Plus size={19} />}
                </button>
                <div id={`faq-${i}`} hidden={faq !== i}>
                  <p>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="closing-line">
        <div className="container">
          <span>THE RIGHT TYRES. THE RIGHT TOOLS.</span>
          <b>THAT’S AUSCO.</b>
        </div>
      </div>
    </>
  );
}
function LocationCards() {
  return (
    <div className="locations-grid">
      {locations.map((l, i) => (
        <Reveal className="location-card" key={l.label}>
          <div className="location-card-top">
            <span className="location-type">{l.label}</span>
            <span className="city-label">{l.city}</span>
          </div>
          <MapPin className="location-icon" size={31} />
          <h3>{l.title}</h3>
          <p>{l.address}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.query)}`}
            target="_blank"
            rel="noreferrer"
            className="location-map-link"
          >
            Open in Google Maps <MapPin size={15} />
          </a>
          <div className="location-card-detail">
            {i === 0 ? <Globe2 size={15} /> : <ShoppingBag size={15} />}{" "}
            {l.detail}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
function Catalogue() {
  const [params, setParams] = useSearchParams();
  const category = (params.get("category") || "All products") as Category;
  const query = params.get("q") || "";
  const [sort, setSort] = useState("featured");
  const [limit, setLimit] = useState(12);
  const [filters, setFilters] = useState(false);
  const setFilter = (key: string, value: string) => {
    setLimit(12);
    setParams(
      (p) => {
        if (!value || value === "All products") p.delete(key);
        else p.set(key, value);
        return p;
      },
      { replace: true },
    );
  };
  let visible = products.filter(
    (p) =>
      (category === "All products" || p.category === category) &&
      `${p.name} ${p.category} ${p.description}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  if (sort === "a-z")
    visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "z-a")
    visible = [...visible].sort((a, b) => b.name.localeCompare(a.name));
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>Our products</span>
          </div>
          <Eyebrow>THE AUSCO CATALOGUE</Eyebrow>
          <h1>
            Right part. <span>Right here.</span>
          </h1>
          <p>Browse motorcycle tyres, hand tools and workshop equipment.</p>
        </div>
        <Wrench className="banner-icon" aria-hidden="true" />
      </section>
      <section className="catalogue-section section">
        <div className="container catalogue-layout">
          <aside
            className={`catalogue-sidebar ${filters ? "show-filters" : ""}`}
          >
            <h2>Shop by category</h2>
            <div className="filter-categories">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter("category", c)}
                  className={c === category ? "selected" : ""}
                  aria-pressed={c === category}
                >
                  {c}
                  <span>
                    {c === "All products"
                      ? products.length
                      : products.filter((p) => p.category === c).length}
                  </span>
                </button>
              ))}
            </div>
            <div className="sidebar-help">
              <MessageCircle size={25} />
              <h3>Not sure what fits?</h3>
              <p>
                Tell us about your vehicle or your next job. We’ll help you find
                your options.
              </p>
              <a
                href={whatsappLink(
                  "Hello Ausco, I need help finding the right product.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Let’s talk <Phone size={15} />
              </a>
            </div>
          </aside>
          <div className="catalogue-content">
            <div className="catalogue-search">
              <Search size={20} />
              <input
                type="search"
                aria-label="Search catalogue"
                placeholder="Search tyres, tools, brands…"
                value={query}
                onChange={(e) => setFilter("q", e.target.value)}
              />
              {query && (
                <button
                  className="icon-button"
                  onClick={() => setFilter("q", "")}
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            <div className="catalogue-toolbar">
              <p>
                <strong>{visible.length}</strong>{" "}
                {visible.length === 1 ? "product" : "products"}
                {category !== "All products" && ` in ${category}`}
              </p>
              <button
                className="mobile-filter"
                onClick={() => setFilters(!filters)}
                aria-expanded={filters}
              >
                <SlidersHorizontal size={16} />
                Categories
              </button>
              <label className="sort-label">
                Sort by{" "}
                <span className="select-wrapper">
                  <select
                    aria-label="Sort products"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="a-z">Name: A–Z</option>
                    <option value="z-a">Name: Z–A</option>
                  </select>
                  <ChevronDown size={15} />
                </span>
              </label>
            </div>
            {visible.length ? (
              <>
                <div className="product-grid catalogue-products">
                  {visible.slice(0, limit).map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                {limit < visible.length && (
                  <div className="load-more">
                    <p>
                      Showing {Math.min(limit, visible.length)} of{" "}
                      {visible.length} products
                    </p>
                    <button
                      className="button button-outline"
                      onClick={() => setLimit(limit + 12)}
                    >
                      Load more products <Plus size={17} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state">
                <Search size={38} />
                <h2>No products found.</h2>
                <p>Try a different name or browse all our categories.</p>
                <button
                  className="button button-dark"
                  onClick={() => {
                    setParams({});
                    setLimit(12);
                  }}
                >
                  See all products
                </button>
              </div>
            )}
            <div className="catalogue-info">
              <PackageCheck size={22} />
              <p>
                <b>Request a quote.</b> Add products and quantities to your
                enquiry, then send your list to our team.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function ProductDetail() {
  const location = useLocation();
  const product = products.find(
    (p) => `/products/${p.id}` === location.pathname,
  );
  const { add, openQuote } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [photoIndex, setPhotoIndex] = useState(0);
  useEffect(() => {
    setQuantity(1);
    setPhotoIndex(0);
  }, [product?.id]);
  if (!product) return <NotFound />;
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  return (
    <>
      <section className="section product-detail">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/products">Products</Link>
            <ChevronRight size={14} />
            <span>{product.name}</span>
          </div>
          <div className="detail-grid">
            <div>
              <ProductImage
                product={product}
                large
                photo={product.gallery?.[photoIndex]}
              />
              {product.gallery && product.gallery.length > 1 && (
                <div
                  className="product-gallery"
                  role="group"
                  aria-label="Product photographs"
                >
                  {product.gallery.map((photo, index) => (
                    <button
                      key={photo.src}
                      type="button"
                      className={photoIndex === index ? "selected" : ""}
                      aria-pressed={photoIndex === index}
                      aria-label={`View photo ${index + 1}: ${photo.alt}`}
                      onClick={() => setPhotoIndex(index)}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        loading="lazy"
                        style={{ objectPosition: photo.position }}
                      />
                    </button>
                  ))}
                </div>
              )}
              {product.note && (
                <p className="photo-disclaimer">{product.note}</p>
              )}
            </div>
            <div className="detail-copy">
              <Eyebrow>{product.category}</Eyebrow>
              <h1>{product.name}</h1>
              <p className="detail-description">{product.description}</p>
              <div className="price-enquiry">
                <span>Pricing on enquiry</span>
                <p>
                  Contact us for available sizes, specifications and a quote.
                </p>
              </div>
              <label className="quantity-label" htmlFor="product-quantity">
                Quantity needed
              </label>
              <div className="detail-order">
                <div className="quantity-control">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    id="product-quantity"
                    aria-label="Product quantity"
                    type="number"
                    min="1"
                    max="999"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        Math.max(1, Math.min(999, Number(e.target.value) || 1)),
                      )
                    }
                  />
                  <button
                    onClick={() => setQuantity(Math.min(999, quantity + 1))}
                    aria-label="Increase quantity"
                    disabled={quantity >= 999}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button
                  className="button button-red"
                  onClick={() => {
                    add(product.id, quantity);
                    openQuote();
                  }}
                >
                  Add to enquiry <ShoppingBag size={17} />
                </button>
              </div>
              <a
                className="button button-outline detail-whatsapp"
                href={whatsappLink(
                  `Hello Ausco, I am interested in ${product.name}. Quantity: ${quantity}. Please confirm specifications, availability and pricing.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> Ask about this product
              </a>
              <div className="detail-assurances">
                <p>
                  <Check size={17} />
                  Confirm sizes & specifications before ordering
                </p>
                <p>
                  <MapPin size={17} />
                  Enquire with our Lagos & Nnewi team
                </p>
                <p>
                  <Phone size={17} />
                  Speak to someone:{" "}
                  <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>COMPLETE YOUR TOOLKIT</Eyebrow>
                <h2>More to explore.</h2>
              </div>
              <Link
                className="text-link"
                to={`/products?category=${encodeURIComponent(product.category)}`}
              >
                View category <Plus size={17} />
              </Link>
            </div>
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
function Contact() {
  const { openQuote } = useShop();
  return (
    <>
      <section className="page-banner contact-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>Find us</span>
          </div>
          <Eyebrow>CONTACT AUSCO</Eyebrow>
          <h1>
            Let’s get <span>to work.</span>
          </h1>
          <p>
            Call our team, send a product enquiry, or visit one of our
            locations.
          </p>
        </div>
        <MapPin className="banner-icon" aria-hidden="true" />
      </section>
      <section className="section contact-actions">
        <div className="container contact-action-grid">
          <a href={`tel:${contact.phone}`}>
            <Phone />
            <span>
              <small>GIVE US A CALL</small>
              <b>{contact.phoneDisplay}</b>
              <p>Also {contact.secondPhoneDisplay}</p>
            </span>
          </a>
          <a href={`mailto:${contact.email}`}>
            <Mail />
            <span>
              <small>WRITE TO THE TEAM</small>
              <b>{contact.email}</b>
              <p>Product & business enquiries</p>
            </span>
          </a>
          <button onClick={openQuote}>
            <ShoppingBag />
            <span>
              <small>PRODUCT ENQUIRIES</small>
              <b>Request a product quote</b>
              <p>Products, quantities & your requirements</p>
            </span>
          </button>
        </div>
      </section>
      <section className="section contact-locations">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>OUR LOCATIONS</Eyebrow>
              <h2>Our offices, shop & branch.</h2>
            </div>
          </div>
          {locations.map((l) => (
            <div
              className="contact-location"
              id={l.label.toLowerCase().replaceAll(" ", "-")}
              key={l.label}
            >
              <div className="location-city-art">
                <MapPin size={44} />
                <span>{l.city.toUpperCase()}</span>
                <small>{l.label}</small>
              </div>
              <div className="contact-location-content">
                <span className="location-type">{l.label}</span>
                <h3>{l.title}</h3>
                <p>{l.address}</p>
                <span className="contact-location-note">
                  {l.detail}. Please call ahead to confirm availability.
                </span>
              </div>
              <a
                className="button button-outline"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.query)}`}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <MapPin size={17} />
              </a>
            </div>
          ))}
        </div>
      </section>
      <section className="contact-bottom">
        <div className="container">
          <Eyebrow>PRODUCT & TRADE ENQUIRIES</Eyebrow>
          <h2>Speak to the Ausco team.</h2>
          <p>Ask about tyre sizes, tool specifications or bulk quantities.</p>
          <a
            className="button button-white"
            href={whatsappLink(
              "Hello Ausco, I would like to speak to your team about tyres and tools.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Start a conversation <MessageCircle size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
function Dialog({
  open,
  onClose,
  children,
  className = "",
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    else if (!open && d?.open) d.close();
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="dialog-inner">{children}</div>
    </dialog>
  );
}
function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) {
      setQ("");
      requestAnimationFrame(() => input.current?.focus());
    }
  }, [open]);
  const results = products
    .filter((p) =>
      `${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase()),
    )
    .slice(0, 6);
  return (
    <Dialog
      open={open}
      onClose={onClose}
      className="search-dialog"
      label="Search products"
    >
      <div className="dialog-heading">
        <div>
          <Eyebrow>SEARCH THE CATALOGUE</Eyebrow>
          <h2>What are you looking for?</h2>
        </div>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Close search"
        >
          <X />
        </button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onClose();
          navigate(`/products?q=${encodeURIComponent(q)}`);
        }}
        className="search-dialog-input"
      >
        <Search />
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try ‘spanners’ or ‘Apollo’"
          aria-label="Search all products"
        />
        <button type="submit">Search</button>
      </form>
      <p className="search-results-label">
        {q ? "MATCHING PRODUCTS" : "EXPLORE THE RANGE"}
      </p>
      <div className="search-results">
        {results.map((p) => (
          <Link to={`/products/${p.id}`} key={p.id} onClick={onClose}>
            <ProductImage product={p} />
            <span>
              <b>{p.name}</b>
              <small>{p.category}</small>
            </span>
            <Plus size={18} />
          </Link>
        ))}
        {results.length === 0 && (
          <p className="no-search-results">
            No matches yet. Try a different name, or contact us for help
            sourcing your item.
          </p>
        )}
      </div>
      <Link
        to={`/products?q=${encodeURIComponent(q)}`}
        onClick={onClose}
        className="button button-dark search-all"
      >
        View {q ? "all results" : "the catalogue"} <Search size={17} />
      </Link>
    </Dialog>
  );
}
function QuoteDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, setQuantity, notify } = useShop();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const selected = items
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.id)! }))
    .filter((i) => i.product);
  const message = `Hello Ausco Ventures International,\nI would like a quote.\n${name ? `Name: ${name}\n` : ""}${city ? `Location: ${city}\n` : ""}\n${selected.length ? selected.map((i) => `• ${i.product.name} — quantity ${i.quantity}`).join("\n") : "I would like to discuss your tyre and tool range."}${notes ? `\n\nMy requirements: ${notes}` : ""}\n\nPlease confirm specifications, current availability and pricing. Thank you.`;
  const download = () => {
    const url = URL.createObjectURL(
      new Blob([message], { type: "text/plain" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "ausco-product-enquiry.txt";
    a.click();
    URL.revokeObjectURL(url);
    notify("Your enquiry has been downloaded.");
  };
  return (
    <Dialog
      open={open}
      onClose={onClose}
      className="quote-dialog"
      label="Your product enquiry"
    >
      <div className="dialog-heading">
        <div>
          <Eyebrow>REQUEST A QUOTE</Eyebrow>
          <h2>
            Your enquiry
            <span className="quote-title-count">{selected.length}</span>
          </h2>
        </div>
        <button
          className="icon-button"
          aria-label="Close enquiry"
          onClick={onClose}
        >
          <X />
        </button>
      </div>
      <p className="quote-intro">
        Choose your products and quantities, then send your enquiry to our team.
      </p>
      {selected.length ? (
        <div className="quote-items">
          {selected.map((i) => (
            <div className="quote-item" key={i.id}>
              <Link to={`/products/${i.id}`} onClick={onClose}>
                <ProductImage product={i.product} />
              </Link>
              <div>
                <span className="product-category">{i.product.category}</span>
                <h3>{i.product.name}</h3>
                <div className="quantity-control">
                  <button
                    aria-label={`Decrease ${i.product.name} quantity`}
                    onClick={() => setQuantity(i.id, i.quantity - 1)}
                  >
                    <Minus size={14} />
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="999"
                    aria-label={`${i.product.name} quantity`}
                    value={i.quantity}
                    onChange={(e) =>
                      setQuantity(
                        i.id,
                        Math.max(1, Math.min(999, Number(e.target.value) || 1)),
                      )
                    }
                  />
                  <button
                    aria-label={`Increase ${i.product.name} quantity`}
                    onClick={() =>
                      setQuantity(i.id, Math.min(999, i.quantity + 1))
                    }
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <button
                className="icon-button remove-item"
                aria-label={`Remove ${i.product.name}`}
                onClick={() => setQuantity(i.id, 0)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="quote-empty">
          <ShoppingBag size={37} />
          <h3>Your enquiry list is empty.</h3>
          <p>
            Add products from the catalogue, or tell us what you need below.
          </p>
          <Link to="/products" onClick={onClose} className="text-link">
            Browse our products <Plus size={16} />
          </Link>
        </div>
      )}
      <form
        className="quote-form"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
        }}
      >
        <h3>Your details</h3>
        <div className="form-row">
          <label>
            Your name <span>(optional)</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chidi Okafor"
              autoComplete="name"
              maxLength={100}
            />
          </label>
          <label>
            Your location <span>(optional)</span>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Ikeja, Lagos"
              autoComplete="address-level2"
              maxLength={100}
            />
          </label>
        </div>
        <label>
          Anything else? <span>(optional)</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tyre sizes, vehicle type, tool specifications or bulk quantities…"
            rows={3}
            maxLength={1500}
          />
        </label>
        <button type="submit" className="button button-red quote-send">
          <MessageCircle size={18} /> Continue on WhatsApp
        </button>
        <a
          className="button button-outline quote-send"
          href={`mailto:${contact.email}?subject=${encodeURIComponent("Product enquiry — Ausco")}&body=${encodeURIComponent(message)}`}
        >
          <Mail size={18} /> Prepare an email enquiry
        </a>
        <p className="quote-privacy">
          Review your enquiry in WhatsApp or your email app before sending.
        </p>
        <div className="quote-other">
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message);
                notify("Enquiry copied to clipboard.");
              } catch {
                notify("Copy unavailable. Download your enquiry instead.");
              }
            }}
          >
            <Copy size={15} />
            Copy enquiry
          </button>
          <button type="button" onClick={download}>
            <Download size={15} />
            Download list
          </button>
        </div>
      </form>
    </Dialog>
  );
}
function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <Eyebrow>PAGE NOT FOUND</Eyebrow>
        <h1>We couldn’t find this page.</h1>
        <p>Browse our catalogue or contact the team for help.</p>
        <Link to="/products" className="button button-red">
          Explore products <ShoppingBag size={17} />
        </Link>
      </div>
    </section>
  );
}
function RouteEffects() {
  const location = useLocation();
  useEffect(() => {
    const title =
      location.pathname === "/products"
        ? "Our products"
        : location.pathname === "/contact"
          ? "Find us"
          : products.find((p) => location.pathname === `/products/${p.id}`)
              ?.name;
    document.title = title
      ? `${title} — AUSCO Ventures International`
      : "AUSCO Ventures International — Keep Moving. Build Better.";
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const timer = setTimeout(
        () =>
          document.getElementById(id)?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          }),
        100,
      );
      return () => clearTimeout(timer);
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);
  return null;
}
function readSavedItems(): QuoteItem[] {
  try {
    const data = JSON.parse(localStorage.getItem("ausco-enquiry") || "[]");
    if (!Array.isArray(data)) return [];
    return data.filter(
      (i) =>
        i &&
        typeof i.id === "string" &&
        products.some((p) => p.id === i.id) &&
        Number.isInteger(i.quantity) &&
        i.quantity > 0 &&
        i.quantity <= 999,
    );
  } catch {
    return [];
  }
}
export default function App() {
  const [items, setItems] = useState<QuoteItem[]>(readSavedItems);
  const [quote, setQuote] = useState(false);
  const [search, setSearch] = useState(false);
  const [toast, setToast] = useState("");
  const [toastHasAction, setToastHasAction] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    try {
      localStorage.setItem("ausco-enquiry", JSON.stringify(items));
    } catch {
      /* Storage may be unavailable in private browsers. */
    }
  }, [items]);
  const notify = (message: string, showEnquiry = false) => {
    setToast(message);
    setToastHasAction(showEnquiry);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3200);
  };
  const add = (id: string, quantity = 1) => {
    setItems((old) => {
      const found = old.find((i) => i.id === id);
      return found
        ? old.map((i) =>
            i.id === id
              ? { ...i, quantity: Math.min(999, i.quantity + quantity) }
              : i,
          )
        : [...old, { id, quantity }];
    });
    notify("Added to your enquiry.", true);
  };
  const setQuantity = (id: string, n: number) =>
    setItems((old) =>
      n <= 0
        ? old.filter((i) => i.id !== id)
        : old.map((i) => (i.id === id ? { ...i, quantity: n } : i)),
    );
  return (
    <ShopContext.Provider
      value={{
        items,
        add,
        setQuantity,
        openQuote: () => setQuote(true),
        openSearch: () => setSearch(true),
        notify,
      }}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <RouteEffects />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Catalogue />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a
        className="floating-contact"
        href={whatsappLink("Hello Ausco, I would like to make an enquiry.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Ausco on WhatsApp"
      >
        <MessageCircle size={24} />
        <span>Let’s talk</span>
      </a>
      <SearchDialog open={search} onClose={() => setSearch(false)} />
      <QuoteDialog open={quote} onClose={() => setQuote(false)} />
      <div
        role="status"
        aria-live="polite"
        className={`toast ${toast ? "visible" : ""}`}
      >
        <Check size={18} />
        {toast}
        {toastHasAction && (
          <button
            onClick={() => {
              setToast("");
              setQuote(true);
            }}
          >
            View enquiry
          </button>
        )}
      </div>
    </ShopContext.Provider>
  );
}
