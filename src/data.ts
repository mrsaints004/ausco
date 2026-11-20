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
export type Product = {
  id: string;
  name: string;
  category: Category;
  image: string;
  description: string;
  note?: string;
  featured?: boolean;
  studio?: boolean;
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
    "An organised selection of sockets, ratchets and spanners in a carry case. Ask our team about the contents and available configurations.",
    true,
  ),
  tool(
    "offset-ring-spanner-set",
    "Offset ring spanner set",
    "Spanners",
    "A practical range of offset ring spanners for the workshop. Contact us to confirm the sizes and set options available.",
    true,
  ),
  tool(
    "red-handle-pliers",
    "Red-grip pliers",
    "Pliers",
    "Pliers for gripping, holding and everyday workshop tasks. Ask about the individual types and sizes available.",
    true,
  ),
  tool(
    "black-yellow-screwdriver-set",
    "Screwdriver collection",
    "Screwdrivers",
    "A selection of black and yellow handle screwdrivers for your toolkit. Confirm tip types, lengths and set options with our team.",
    true,
  ),
  ...["Apollo", "Ausco", "Giant Moon", "Mecho"].map((brand) => ({
    id: `${brand.toLowerCase().replace(" ", "-")}-tyres`,
    name: `${brand} tyres`,
    category: "Tyres" as Category,
    image: "/images/tyres-and-tools-hero.webp",
    description: `Explore ${brand} tyre options for motorcycles and tricycles. Share your vehicle type and tyre size so our team can help confirm the right fit.`,
    note: "Illustrative image. Ask about sizes and current availability.",
    studio: true,
  })),
  tool(
    "socket-set-in-box",
    "Boxed socket set",
    "Sockets & wrenches",
    "A compact selection of sockets for fastening tasks. Ask for the available drive sizes and set contents.",
  ),
  tool(
    "combination-pliers-set",
    "Combination pliers selection",
    "Pliers",
    "Pliers for general workshop and mechanical jobs. Ask our team about individual options and quantities.",
  ),
  tool(
    "mechanics-hand-tool-kit",
    "Mechanic’s hand tool kit",
    "Tool sets",
    "A selection of hand tools in a fitted case. Contact us to confirm the tool combination available.",
  ),
  tool(
    "hand-scrubbing-brushes",
    "Hand scrubbing brushes",
    "Workshop essentials",
    "Small hand brushes for workshop cleaning and surface preparation. Ask for the available shapes and pack quantities.",
  ),
  tool(
    "star-handle-screwdrivers",
    "Star-handle screwdrivers",
    "Screwdrivers",
    "Screwdrivers with shaped grips for everyday use. Confirm the available lengths and tips with our team.",
  ),
  tool(
    "coloured-handle-screwdrivers",
    "Colour-grip screwdrivers",
    "Screwdrivers",
    "A range of colourful handle screwdrivers. Ask for individual tools or sets to suit your requirements.",
  ),
  tool(
    "heavy-duty-screwdriver-set",
    "Workshop screwdriver set",
    "Screwdrivers",
    "A selection of screwdrivers for workshop use. Contact us for sizes, tip types and availability.",
  ),
  tool(
    "yellow-grip-screwdrivers",
    "Yellow-grip screwdrivers",
    "Screwdrivers",
    "Yellow handle drivers for your toolkit. Ask about the sizes and pack options available.",
  ),
  tool(
    "precision-tool-packs",
    "Precision tool packs",
    "Tool sets",
    "Packaged precision tools for smaller tasks. Confirm the contents and available packs with our team.",
  ),
  tool(
    "voltage-tester-screwdrivers",
    "Voltage tester screwdrivers",
    "Screwdrivers",
    "Packaged tester screwdrivers. Ask our team to confirm the model, rated range and suitability for your task.",
  ),
  tool(
    "blue-handle-screwdrivers",
    "Blue-grip screwdrivers",
    "Screwdrivers",
    "Blue handle screwdrivers in a range of sizes. Ask our team about available individual tools and sets.",
  ),
  tool(
    "socket-and-ratchet-case",
    "Socket & ratchet case",
    "Sockets & wrenches",
    "Sockets and ratchets organised in a carry case. Confirm the drive sizes and contents before ordering.",
  ),
  tool(
    "locking-pliers-packs",
    "Locking pliers",
    "Pliers",
    "Locking pliers for holding and clamping tasks. Ask about the available sizes and jaw configurations.",
  ),
  tool(
    "deep-impact-sockets",
    "Deep socket selection",
    "Sockets & wrenches",
    "Deep sockets for recessed fastening tasks. Ask our team to confirm drive size and suitability for your application.",
  ),
  tool(
    "long-shaft-screwdrivers",
    "Long-shaft screwdrivers",
    "Screwdrivers",
    "Longer shaft drivers for reaching recessed fasteners. Confirm the available lengths and tips.",
  ),
  tool(
    "socket-wrench-collection",
    "Socket wrench collection",
    "Sockets & wrenches",
    "A range of socket wrenches for mechanical tasks. Contact us for sizes and availability.",
  ),
  tool(
    "chrome-socket-set",
    "Chrome socket selection",
    "Sockets & wrenches",
    "An assortment of chrome sockets for workshop use. Ask for the available sizes and drive options.",
  ),
  tool(
    "diagonal-cutting-pliers",
    "Diagonal cutting pliers",
    "Pliers",
    "Blue-grip diagonal cutting pliers. Confirm the available sizes and material suitability with our team.",
  ),
  tool(
    "tubular-box-spanners",
    "Tubular box spanners",
    "Spanners",
    "Tubular spanners for fastening work. Confirm the sizes and configurations available with our team.",
  ),
  tool(
    "black-handle-screwdrivers",
    "Black-handle screwdrivers",
    "Screwdrivers",
    "A selection of black handle screwdrivers. Ask about the tip types and shaft lengths available.",
  ),
  tool(
    "orange-black-screwdrivers",
    "Orange-grip screwdrivers",
    "Screwdrivers",
    "Orange and black handle screwdrivers. Ask for available shaft lengths, tips and quantities.",
  ),
  tool(
    "yellow-handle-driver-set",
    "Yellow-handle driver set",
    "Screwdrivers",
    "A coordinated selection of yellow handle screwdrivers. Contact us to confirm contents and availability.",
  ),
  tool(
    "blue-handle-driver-display",
    "Blue-handle driver selection",
    "Screwdrivers",
    "A range of blue handle drivers for your workshop. Ask our team about sizes and ordering options.",
  ),
  tool(
    "mixed-handle-screwdrivers",
    "Mixed-grip screwdriver set",
    "Screwdrivers",
    "A mixed selection of screwdrivers for different tasks. Ask for available set contents.",
  ),
  tool(
    "red-grip-tool-assortment",
    "Red-grip tool assortment",
    "Tool sets",
    "A selection of red handle hand tools. Contact our team to confirm individual items and set options.",
  ),
  tool(
    "hand-riveters",
    "Hand riveters",
    "Workshop essentials",
    "Hand riveters for fastening jobs. Contact our team to confirm compatible rivet sizes and available models.",
  ),
  tool(
    "yellow-handle-diagonal-cutters",
    "Yellow-grip diagonal cutters",
    "Pliers",
    "Packaged diagonal cutting pliers with yellow handles. Ask about sizes, quantities and suitable applications.",
  ),
  tool(
    "three-colour-screwdrivers",
    "Three-colour screwdriver selection",
    "Screwdrivers",
    "Screwdrivers with yellow, red and green grip accents. Ask our team to confirm available tip types and lengths.",
  ),
  tool(
    "socket-extension-bars",
    "Socket extension bars",
    "Sockets & wrenches",
    "Extension bars for socket access. Ask about drive sizes, lengths and compatibility.",
  ),
  tool(
    "combination-spanner-roll",
    "Spanner roll set",
    "Spanners",
    "Combination spanners organised in a tool roll. Ask about the available set sizes and contents.",
  ),
  tool(
    "wooden-wire-brushes",
    "Wood-handle wire brushes",
    "Carpentry",
    "Wooden handle brushes for cleaning and surface preparation. Contact our team for available options.",
  ),
  tool(
    "yellow-grip-screwdriver-selection",
    "Yellow-grip screwdriver selection",
    "Screwdrivers",
    "Yellow and black handle screwdrivers for everyday fastening work. Confirm tip types and lengths with our team.",
  ),
  tool(
    "hacksaw-blade-packs",
    "Hacksaw blade packs",
    "Carpentry",
    "Replacement hacksaw blades. Ask our team to confirm blade lengths, tooth profiles and material suitability.",
  ),
  tool(
    "red-handle-hacksaw-frame",
    "Red-handle hacksaw frame",
    "Carpentry",
    "A hacksaw frame for your workshop. Ask our team about frame size and compatible blades.",
  ),
  tool(
    "socket-drive-handles",
    "Socket drive handles",
    "Sockets & wrenches",
    "A selection of socket drive handles and accessories. Contact our team to confirm drive sizes and available options.",
  ),
  tool(
    "paint-brushes",
    "Paint brushes",
    "Carpentry",
    "Red handle paint brushes for your finishing work. Ask about the brush widths and pack options available.",
  ),
  tool(
    "mechanics-socket-kit",
    "Mechanic’s socket kit",
    "Sockets & wrenches",
    "A socket toolkit in a carry case. Ask our team about the drive sizes and included accessories.",
  ),
  tool(
    "l-shape-box-wrenches",
    "L-shape wrenches",
    "Sockets & wrenches",
    "Angled socket wrenches for mechanical work. Contact us for available sizes and quantities.",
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
  phone: "+2348034069823",
  phoneDisplay: "0803 406 9823",
  secondPhone: "+2348036223310",
  secondPhoneDisplay: "0803 622 3310",
  email: "princenwachi28@yahoo.com",
};
export const locations = [
  {
    label: "Head office",
    city: "Lagos",
    title: "Let’s talk business.",
    address:
      "Suite 6/16, Office Block, Aspamda Trade Fair Complex, Lagos–Badagry Expressway, Lagos, Nigeria.",
    query: "Aspamda Trade Fair Complex Lagos Nigeria",
    detail: "Business enquiries & supply discussions",
  },
  {
    label: "Our shop",
    city: "Lagos",
    title: "Find your next essential.",
    address:
      "Zone F2, Shops 49, 50, 69 & 70, Aspamda Trade Fair Complex, Lagos, Nigeria.",
    query: "Zone F2 Aspamda Trade Fair Complex Lagos Nigeria",
    detail: "Product enquiries & in-person visits",
  },
  {
    label: "Nnewi branch",
    city: "Anambra",
    title: "Closer to your workshop.",
    address:
      "Zone 19, Shops 95–100, Nkwo Nnewi Main Market, Nnewi, Anambra State, Nigeria.",
    query: "Nkwo Nnewi Main Market Anambra Nigeria",
    detail: "Tyres, tools & local product enquiries",
  },
];
export function whatsappLink(message: string) {
  return `https://wa.me/${contact.phone.replace("+", "")}?text=${encodeURIComponent(message)}`;
}
