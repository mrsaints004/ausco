export type Category =
  | "All products"
  | "Tyres"
  | "Screwdrivers"
  | "Pliers"
  | "Sockets & wrenches"
  | "Spanners"
  | "Carpentry"
  | "Tool sets"
  | "Workshop essentials";
export type ProductPhoto = {
  src: string;
  alt: string;
  position?: string;
};
export type Product = {
  id: string;
  name: string;
  category: Category;
  image: string;
  description: string;
  note?: string;
  featured?: boolean;
  studio?: boolean;
  photograph?: boolean;
  imagePosition?: string;
  gallery?: ProductPhoto[];
};
const tool = (
  id: string,
  name: string,
  category: Category,
  description: string,
  featured = false,
): Product => ({
  id,
  name,
  category,
  image: `/images/products/${id}.webp`,
  description,
  featured,
});
export const products: Product[] = [
  tool(
    "green-mechanics-tool-case",
    "Mechanic’s tool case",
    "Tool sets",
    "Sockets, ratchets and spanners organised in a portable green tool case.",
    true,
  ),
  tool(
    "offset-ring-spanner-set",
    "Offset ring spanner set",
    "Spanners",
    "Double-ended ring spanners supplied in a roll pouch.",
    true,
  ),
  tool(
    "red-handle-pliers",
    "Red-grip pliers",
    "Pliers",
    "Red-grip pliers for gripping, holding and cutting tasks.",
    true,
  ),
  tool(
    "black-yellow-screwdriver-set",
    "Screwdriver collection",
    "Screwdrivers",
    "Black and yellow handle screwdrivers for general fastening tasks.",
    true,
  ),
  ...["Apollo", "Ausco", "Giant Moon", "Mecho"].map(
    (brand): Product => ({
      id: `${brand.toLowerCase().replace(" ", "-")}-tyres`,
      name: `${brand} tyres`,
      category: "Tyres" as Category,
      image: "/images/tyres-and-tools-hero.webp",
      description: `${brand} tyres for motorcycles and tricycles. Share your vehicle type and tyre size when enquiring.`,
      note: "Image for reference. Tyre patterns vary by model and size.",
      studio: true,
    }),
  ),
  tool(
    "socket-set-in-box",
    "Boxed socket set",
    "Sockets & wrenches",
    "A compact selection of sockets for fastening tasks.",
  ),
  tool(
    "combination-pliers-set",
    "Combination pliers selection",
    "Pliers",
    "Pliers for general workshop and mechanical jobs.",
  ),
  tool(
    "mechanics-hand-tool-kit",
    "Mechanic’s hand tool kit",
    "Tool sets",
    "A selection of hand tools in a fitted case.",
  ),
  tool(
    "hand-scrubbing-brushes",
    "Hand scrubbing brushes",
    "Workshop essentials",
    "Small hand brushes for workshop cleaning and surface preparation.",
  ),
  tool(
    "star-handle-screwdrivers",
    "Star-handle screwdrivers",
    "Screwdrivers",
    "Screwdrivers with shaped grips for everyday use.",
  ),
  tool(
    "coloured-handle-screwdrivers",
    "Colour-grip screwdrivers",
    "Screwdrivers",
    "A range of colourful handle screwdrivers.",
  ),
  tool(
    "heavy-duty-screwdriver-set",
    "Workshop screwdriver set",
    "Screwdrivers",
    "A selection of screwdrivers for workshop use.",
  ),
  tool(
    "yellow-grip-screwdrivers",
    "Yellow-grip screwdrivers",
    "Screwdrivers",
    "Yellow handle drivers for your toolkit.",
  ),
  tool(
    "precision-tool-packs",
    "Precision tool packs",
    "Tool sets",
    "Packaged precision tools for smaller tasks.",
  ),
  tool(
    "voltage-tester-screwdrivers",
    "Voltage tester screwdrivers",
    "Screwdrivers",
    "Packaged tester screwdrivers.",
  ),
  tool(
    "blue-handle-screwdrivers",
    "Blue-grip screwdrivers",
    "Screwdrivers",
    "Blue handle screwdrivers in a range of sizes.",
  ),
  tool(
    "socket-and-ratchet-case",
    "Socket & ratchet case",
    "Sockets & wrenches",
    "Sockets and ratchets organised in a carry case.",
  ),
  tool(
    "locking-pliers-packs",
    "Locking pliers",
    "Pliers",
    "Locking pliers for holding and clamping tasks.",
  ),
  tool(
    "deep-impact-sockets",
    "Deep socket selection",
    "Sockets & wrenches",
    "Deep sockets for recessed fastening tasks.",
  ),
  tool(
    "long-shaft-screwdrivers",
    "Long-shaft screwdrivers",
    "Screwdrivers",
    "Longer shaft drivers for reaching recessed fasteners.",
  ),
  tool(
    "socket-wrench-collection",
    "Socket wrench collection",
    "Sockets & wrenches",
    "A range of socket wrenches for mechanical tasks.",
  ),
  tool(
    "chrome-socket-set",
    "Chrome socket selection",
    "Sockets & wrenches",
    "An assortment of chrome sockets for workshop use.",
  ),
  tool(
    "diagonal-cutting-pliers",
    "Diagonal cutting pliers",
    "Pliers",
    "Blue-grip diagonal cutting pliers.",
  ),
  tool(
    "tubular-box-spanners",
    "Tubular box spanners",
    "Spanners",
    "Tubular spanners for fastening work.",
  ),
  tool(
    "black-handle-screwdrivers",
    "Black-handle screwdrivers",
    "Screwdrivers",
    "A selection of black handle screwdrivers.",
  ),
  tool(
    "orange-black-screwdrivers",
    "Orange-grip screwdrivers",
    "Screwdrivers",
    "Orange and black handle screwdrivers.",
  ),
  tool(
    "yellow-handle-driver-set",
    "Yellow-handle driver set",
    "Screwdrivers",
    "A coordinated selection of yellow handle screwdrivers.",
  ),
  tool(
    "blue-handle-driver-display",
    "Blue-handle driver selection",
    "Screwdrivers",
    "A range of blue handle drivers for your workshop.",
  ),
  tool(
    "mixed-handle-screwdrivers",
    "Mixed-grip screwdriver set",
    "Screwdrivers",
    "A mixed selection of screwdrivers for different tasks.",
  ),
  tool(
    "red-grip-tool-assortment",
    "Red-grip tool assortment",
    "Tool sets",
    "A selection of red handle hand tools.",
  ),
  tool(
    "hand-riveters",
    "Hand riveters",
    "Workshop essentials",
    "Hand riveters for fastening jobs.",
  ),
  tool(
    "yellow-handle-diagonal-cutters",
    "Yellow-grip diagonal cutters",
    "Pliers",
    "Packaged diagonal cutting pliers with yellow handles.",
  ),
  tool(
    "three-colour-screwdrivers",
    "Three-colour screwdriver selection",
    "Screwdrivers",
    "Screwdrivers with yellow, red and green grip accents.",
  ),
  tool(
    "socket-extension-bars",
    "Socket extension bars",
    "Sockets & wrenches",
    "Extension bars for socket access.",
  ),
  tool(
    "combination-spanner-roll",
    "Spanner roll set",
    "Spanners",
    "Combination spanners organised in a tool roll.",
  ),
  tool(
    "wooden-wire-brushes",
    "Wood-handle wire brushes",
    "Carpentry",
    "Wooden handle brushes for cleaning and surface preparation.",
  ),
  tool(
    "yellow-grip-screwdriver-selection",
    "Yellow-grip screwdriver selection",
    "Screwdrivers",
    "Yellow and black handle screwdrivers for everyday fastening work.",
  ),
  tool(
    "hacksaw-blade-packs",
    "Hacksaw blade packs",
    "Carpentry",
    "Replacement hacksaw blades.",
  ),
  tool(
    "red-handle-hacksaw-frame",
    "Red-handle hacksaw frame",
    "Carpentry",
    "A hacksaw frame for your workshop.",
  ),
  tool(
    "socket-drive-handles",
    "Socket drive handles",
    "Sockets & wrenches",
    "A selection of socket drive handles and accessories.",
  ),
  tool(
    "paint-brushes",
    "Paint brushes",
    "Carpentry",
    "Red handle paint brushes for your finishing work.",
  ),
  tool(
    "mechanics-socket-kit",
    "Mechanic’s socket kit",
    "Sockets & wrenches",
    "A socket toolkit in a carry case.",
  ),
  tool(
    "l-shape-box-wrenches",
    "L-shape wrenches",
    "Sockets & wrenches",
    "Angled socket wrenches for mechanical work.",
  ),
];
products[0].image = "/images/mechanics-tool-case-studio.webp";
products[0].studio = true;
products[1].image = "/images/spanners-studio.webp";
products[1].studio = true;
products[2].image = "/images/pliers-studio.webp";
products[2].studio = true;
products[3].image = "/images/screwdrivers-studio.webp";
products[3].studio = true;

const tyrePhotographs: Record<string, ProductPhoto[]> = {
  "apollo-tyres": [
    {
      src: "/images/products/apollo-tyres-stack.webp",
      alt: "Apollo tyres stacked in the Ausco shop with purple and orange brand labels",
      position: "50% 52%",
    },
    {
      src: "/images/products/apollo-tyres-shop-display.webp",
      alt: "Apollo motorcycle and tricycle tyres on display at Ausco",
    },
    {
      src: "/images/products/ausco-shop-tyre-stock.webp",
      alt: "Tyre stock inside the Ausco shop",
    },
  ],
  "ausco-tyres": [
    {
      src: "/images/products/ausco-tyres-display.webp",
      alt: "Ausco tyres with blue brand labels on the middle shelf of the display",
      position: "50% 64%",
    },
  ],
  "giant-moon-tyres": [
    {
      src: "/images/products/giant-moon-tyres-display.webp",
      alt: "Giant Moon tyres with purple brand labels on display at Ausco",
      position: "50% 32%",
    },
  ],
};
for (const product of products) {
  const gallery = tyrePhotographs[product.id];
  if (!gallery) continue;
  product.image = gallery[0].src;
  product.imagePosition = gallery[0].position;
  product.gallery = gallery;
  product.photograph = true;
  product.studio = false;
  delete product.note;
}
export const categories: Category[] = [
  "All products",
  "Tyres",
  "Screwdrivers",
  "Pliers",
  "Sockets & wrenches",
  "Spanners",
  "Carpentry",
  "Tool sets",
  "Workshop essentials",
];
export const contact = {
  phone: "+2348034059823",
  phoneDisplay: "0803 405 9823",
  secondPhone: "+2348036223310",
  secondPhoneDisplay: "0803 622 3310",
  email: "sales@auscoventures.com.ng",
};
export const locations = [
  {
    label: "Head office",
    city: "Lagos",
    title: "Lagos head office",
    address:
      "Suite 6/16, Office Block, Aspamda Trade Fair Complex, Lagos–Badagry Expressway, Lagos, Nigeria.",
    query: "Aspamda Trade Fair Complex Lagos Nigeria",
    detail: "Business & trade enquiries",
  },
  {
    label: "Our shop",
    city: "Lagos",
    title: "Aspamda shop",
    address:
      "Zone F2, Shops 49, 50, 69 & 70, Aspamda Trade Fair Complex, Lagos, Nigeria.",
    query: "Zone F2 Aspamda Trade Fair Complex Lagos Nigeria",
    detail: "Product enquiries & shop visits",
  },
  {
    label: "Nnewi branch",
    city: "Anambra",
    title: "Nnewi branch",
    address:
      "Zone 19, Shops 95–100, Nkwo Nnewi Main Market, Nnewi, Anambra State, Nigeria.",
    query: "Nkwo Nnewi Main Market Anambra Nigeria",
    detail: "Tyres, tools & product enquiries",
  },
];
export function whatsappLink(message: string) {
  return `https://wa.me/${contact.phone.replace("+", "")}?text=${encodeURIComponent(message)}`;
}
