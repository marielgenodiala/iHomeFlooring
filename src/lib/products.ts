export interface Product {
  id: string;
  name: string;
  category: 'hybrid-timber-flooring' | 'laminate-timber-flooring' | 'engineered-timber-flooring';
  description: string;
  specs: Record<string, string>;
  disclaimer?: string;
}

export const products: Product[] = [
  {
    id: 'aged-grey-oak',
    name: 'Aged Grey Oak',
    category: 'hybrid-timber-flooring',
    description: 'Titan Hybrid Home is a rigid core vinyl floor in a classic-sized plank, making it ideal for smaller homes, apartment living or rental properties. Fully waterproof with integrated acoustic underlay allows the click planks to be installed in all rooms and over all kinds of flat surfaces.',
    specs: {
      'Product Code': 'TIRH897',
      'Brand': 'Titan',
      'Colour': 'Aged Grey Oak (Grey)',
      'Finish': 'Matt',
      'Size': '1220 x 180mm',
      'Thickness': '5mm',
      'Planks per Pack': '10',
      'Pack Size': '2.196m2',
      'Pack Weight': '20 kg',
      'Wear Class (EN13329)': '32',
      'Domestic Warranty': '15 Years',
      'Commercial Warranty': 'Available on request',
    },
  },
  {
    id: 'aged-oak',
    name: 'Aged Oak',
    category: 'hybrid-timber-flooring',
    description: 'Premium hybrid timber flooring with natural oak appearance and modern click system installation.',
    specs: {
      'Dimension': '1800 x 228 x 9 mm',
      'Top Layer': '0.5 mm',
      'Built-In Underlay': '2 mm',
      'Surface': 'UV Coating',
      'Joining System': 'Licensed Click System',
      'Slip Resistance': 'P4',
      'Acoustic Rating': 'L\'nT,w: 36 | FIIC 71',
      'Pack Size': '1.6416m2 | 4 Boards | 24 kg',
    },
    disclaimer: 'This product is made from natural materials, individual pieces and batches may vary in colour, texture and naturally occurring features. This sample is only an indication of colours and is not necessarily representative of the overall effect.',
  },
  {
    id: 'almond-white',
    name: 'Almond White',
    category: 'hybrid-timber-flooring',
    description: 'Elegant white hybrid timber flooring with premium finish and acoustic properties.',
    specs: {
      'Dimension': '1500 x 230 x 8 mm',
      'Top Layer': '0.5 mm',
      'Built-In Underlay': '2 mm',
      'Surface': 'UV Coating',
      'Joining System': 'Licensed Click System',
      'Slip Resistance': 'P4',
      'Acoustic Rating': 'L\'nT,w: 42 | FIIC 65',
      'Pack Size': '1.725m2 | 5 Boards | 22 kg',
    },
    disclaimer: 'This product is made from natural materials, individual pieces and batches may vary in colour, texture and naturally occurring features. This sample is only an indication of colours and is not necessarily representative of the overall effect.',
  },
  {
    id: 'acacia-laminate-flooring',
    name: 'Acacia Laminate Flooring',
    category: 'laminate-timber-flooring',
    description: 'Clix Laminate is an ideal flooring choice for any family, with the durability to withstand day-to-day wear, as well as being hygienic and low maintenance. These premium high-density panels come in a collection of nature-inspired designs, with the melamine finish creating a fresh and matt look to complement any style of home. Choose an affordable laminate flooring that keeps bacteria at bay and is tough enough to take on the unpredictability of family life.\n\nIn addition to being a stylish and cost-effective flooring solution, Clix is certified low emission and environmentally friendly, as great value should not cost the earth.',
    specs: {
      'Product Code': 'CXF00468',
      'Brand': 'Clix',
      'Colour': 'Acacia (Neutral)',
      'Finish': 'Matt',
      'Size': '1261 x 192mm',
      'Thickness': '7mm',
      'Planks per Pack': '10',
      'Pack Size': '2.421m²',
      'Pack Weight': '15.747 kg',
      'Bevel': 'None',
      'Treatment': 'None',
      'Wear Class (EN13329)': '32',
      'Domestic Warranty': '15 Years',
      'Commercial Warranty': 'Available on request',
    },
  },
  {
    id: 'authentic-oak-laminate-flooring',
    name: 'Authentic Oak Laminate Flooring',
    category: 'laminate-timber-flooring',
    description: 'Inspired by nature, the Authentic Oak Nature is rich in colour and complements both light and dark styling. Achieve a classic look in your home with flooring that looks identical to natural oak wood.\n\nThe Clix Laminate range is an affordable option and stylish addition to any home that requires durable flooring. The high-density panels and quality melamine finish result in a stylish flooring solution, that is tough enough to withstand decades of wear. The materials also make the Clix Laminate easy to clean and maintain a hygienic household.',
    specs: {
      'Product Code': 'CXF00524',
      'Brand': 'Clix',
      'Colour': 'Authentic Oak Nature (Neutral)',
      'Finish': 'Matt',
      'Size': '1261 x 192mm',
      'Thickness': '7mm',
      'Planks per Pack': '10',
      'Pack Size': '2.421m²',
      'Pack Weight': '15.747 kg',
      'Bevel': 'None',
      'Treatment': 'None',
      'Wear Class (EN13329)': '32',
      'Domestic Warranty': '15 Years',
      'Commercial Warranty': 'Available on request',
    },
  },
  {
    id: 'authentic-oak-light-grey',
    name: 'Authentic Oak Light Grey',
    category: 'laminate-timber-flooring',
    description: 'Clix Laminate flooring in Authentic Oak Light Grey is a smoky, ashen light grey shade that will have your new floor looking chic, understated and modern. For low maintenance, cost-effective flooring, Clix Laminate is the perfect option for your new floor – providing you with a tough and durable surface without compromising on the look of your home.\n\nHygienic and easy to clean, Clix Laminate\'s smooth, matte surface doesn\'t hold onto dirt or bacteria, making it safe for the whole family to enjoy! Even better, Clix Laminate is environmentally friendly and low emission, giving you peace of mind that you are doing your bit to stay green!',
    specs: {
      'Product Code': 'CXF00481',
      'Brand': 'Clix',
      'Colour': 'Authentic Oak Light Grey (Grey)',
      'Finish': 'Matt',
      'Size': '1261 x 192mm',
      'Thickness': '7mm',
      'Planks per Pack': '10',
      'Pack Size': '2.421m²',
      'Pack Weight': '15.747 kg',
      'Bevel': 'None',
      'Treatment': 'None',
      'Wear Class (EN13329)': '32',
      'Domestic Warranty': '15 Years',
      'Commercial Warranty': 'Available on request',
    },
  },
  {
    id: 'acorn-brown',
    name: 'Acorn Brown',
    category: 'engineered-timber-flooring',
    description: 'Premium engineered timber flooring with brushed UV lacquer finish and micro bevel edges.',
    specs: {
      'Timber Grade': 'Prime',
      'Dimension': '600 x 120 x 15 mm',
      'Top Layer': '3 mm',
      'Surface Finish': 'Brushed UV Lacquer',
      'Edges': '4 Sided Micro Bevel',
      'Joining System': 'Tongue and Groove',
      'Moisture Content': '8-12%',
      'Installation Method': 'Direct Stick',
      'Slip Resistance': 'P3',
      'CHF Value': '3.7 kW/m2',
      'Smoke Value': '64 %.min',
      'Pack Size': '1.152m2 | 16 Boards | 11 kg',
      'Nesting': '0% Random Short Boards',
    },
    disclaimer: 'This product is made from natural materials, individual pieces and batches may vary in colour, texture and naturally occurring features. This sample is only an indication of colours and is not necessarily representative of the overall effect.',
  },
  {
    id: 'antique-brown',
    name: 'Antique Brown',
    category: 'engineered-timber-flooring',
    description: 'Engineered timber flooring with natural grade timber and versatile installation options.',
    specs: {
      'Timber Grade': 'Natural',
      'Dimension': '1900 x 190 x 14 mm',
      'Top Layer': '2 mm',
      'Surface Finish': 'Brushed UV Lacquer',
      'Edges': '4 Sided Micro Bevel',
      'Joining System': 'Tongue and Groove',
      'Moisture Content': '8-12%',
      'Installation Method': 'Floating/Direct Stick',
      'Slip Resistance': 'P3',
      'CHF Value': '4.1 kW/m2',
      'Smoke Value': '44 %.min',
      'Pack Size': '2.888 m2 | 8 Boards | 26 kg',
      'Pack Size (NEW)': '2.166 m2 | 6 Boards | 20.5 kg',
      'Nesting': '<25% Random Short Boards',
    },
    disclaimer: 'This product is made from natural materials, individual pieces and batches may vary in colour, texture and naturally occurring features. This sample is only an indication of colours and is not necessarily representative of the overall effect.',
  },
  {
    id: 'antique-white',
    name: 'Antique White',
    category: 'engineered-timber-flooring',
    description: 'Premium engineered timber flooring with prime grade timber and elegant white finish.',
    specs: {
      'Timber Grade': 'Prime',
      'Dimension': '1900 x 190 x 15 mm',
      'Top Layer': '3 mm',
      'Surface Finish': 'Brushed UV Lacquer',
      'Edges': '4 Sided Micro Bevel',
      'Joining System': 'Tongue and Groove',
      'Moisture Content': '8-12%',
      'Installation Method': 'Floating/Direct Stick',
      'Slip Resistance': 'P3',
      'Pack Size': '1.805m2 | 5 Boards | 18.2 kg',
      'Nesting': '<25% Random Short Boards',
    },
    disclaimer: 'This product is made from natural materials, individual pieces and batches may vary in colour, texture and naturally occurring features. This sample is only an indication of colours and is not necessarily representative of the overall effect.',
  },
];

export const categories = [
  {
    id: 'hybrid-timber-flooring',
    name: 'Hybrid Timber Flooring',
    description: 'Rigid core vinyl flooring with natural timber appearance and modern click systems.',
  },
  {
    id: 'laminate-timber-flooring',
    name: 'Laminate Timber Flooring',
    description: 'Durable, affordable laminate options with authentic timber finishes and easy maintenance.',
  },
  {
    id: 'engineered-timber-flooring',
    name: 'Engineered Timber Flooring',
    description: 'Premium engineered timber with real wood veneer and professional-grade finishes.',
  },
];

export function getProductsByCategory(categoryId: string) {
  return products.filter((p) => p.category === categoryId);
}

export function getProductById(productId: string) {
  return products.find((p) => p.id === productId);
}

export function getCategoryById(categoryId: string) {
  return categories.find((c) => c.id === categoryId);
}
