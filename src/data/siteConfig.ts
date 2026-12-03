export interface SabziItem {
  id: number;
  name: string;
  tag: string;
}

export const SITE_CONFIG = {
  copyrightYear: "2026",
  businessName: "The Tiffin Time",
  tagline: "Trust The Taste",
  badge: "100% Pure Vegetarian • Fresh & Hygienic",
  phoneDisplay: "+91 82639 04156",
  phoneDial: "+918263904156",
  whatsappNumber: "918263904156",
  address: "Chinchbhuvan, Wardha Road, Nagpur, Maharashtra",
  serviceZones: "Chinchbhuvan, MIHAN, Somalwada, Wardha Road & Nearby Campuses",
  mapsDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Tiffin+Time+Chinchbhuvan+Nagpur&query_place_id=ChIJhwOkVAe_1DsRmXNV5CMp-Go",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.127634604559!2d79.057795710628!3d21.067563900000014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bf0754a40387%3A0x6af82923e4557399!2sThe%20Tiffin%20Time!5e0!3m2!1sen!2sin!4v1796056948107!5m2!1sen!2sin",
  deliverySlots: [
    {
      label: "Lunch Delivery",
      time: "12:00 PM – 2:00 PM",
      note: "Ideal for corporate offices & college campuses",
    },
    {
      label: "Dinner Delivery",
      time: "8:00 PM – 10:00 PM",
      note: "Freshly prepared homestyle dinner at your doorstep",
    },
  ],
  tiffinPlan: {
    name: "Normal Tiffin",
    price: "₹100",
    unit: "per meal",
    includes: ["Dal", "Rice", "4 Roti", "Fresh Sabzi", "Salad"],
    highlights: ["100% Vegetarian", "Freshly Cooked Daily", "Hygienic Packaging"],
  },
  sabziMenu: [
    { id: 1, name: "Phool Gobi Masala", tag: "Classic" },
    { id: 2, name: "Patta Gobi Fry", tag: "Light & Crisp" },
    { id: 3, name: "Bhindi Masala", tag: "Favourite" },
    { id: 4, name: "Shimla Mirch Aloo", tag: "Homestyle" },
    { id: 5, name: "Cholai Fali", tag: "Seasonal" },
    { id: 6, name: "Gawar Fali Masala", tag: "Homestyle" },
    { id: 7, name: "Lauki Chana", tag: "Wholesome" },
    { id: 8, name: "Karela Fry", tag: "Healthy" },
    { id: 9, name: "Turai Masala", tag: "Light" },
    { id: 10, name: "Parwal Masala", tag: "Traditional" },
    { id: 11, name: "Palak", tag: "Iron-Rich" },
    { id: 12, name: "Methi", tag: "Fresh Greens" },
    { id: 13, name: "Cholai Bhaji", tag: "Leafy Special" },
  ] as SabziItem[],
};

export function getWhatsAppUrl(source?: string | null): string {
  const normalized = (source || "").toLowerCase().trim();
  let message =
    "Hi The Tiffin Time! I visited your website and would like to know today's sabzi and tiffin availability.";

  if (normalized.includes("campus") || normalized.includes("college")) {
    message =
      "Hi The Tiffin Time! I scanned your campus poster and want to order/enquire about the ₹100 Normal Tiffin.";
  } else if (normalized.includes("corp") || normalized.includes("office")) {
    message =
      "Hi The Tiffin Time! I scanned your office poster and want to enquire about daily corporate tiffin delivery.";
  } else if (normalized) {
    message = `Hi The Tiffin Time! I scanned your QR poster (${normalized}) and want to know today's tiffin menu.`;
  }

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}