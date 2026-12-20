export const SUGGESTED_QUESTIONS = [
  'What products do you currently offer?',
  'What size room & capacity do your systems support?',
  'What is the starting price of your machines?',
  'Which crops and produce can be dried?',
  'How much energy / power is consumed?',
  'What upcoming products are releasing soon?',
  'What is the temperature range & shelf life?',
  'What warranty & after-sales support do you offer?',
  'How does installation & maintenance work?',
  'Do you build custom systems for cooperatives?',
  'Tell me about Innova Tech',
  'How can I contact you or get a quote?',
];

const INTENTS = [
  {
    id: 'greeting',
    phrases: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'],
    keywords: ['hi', 'hello', 'hey', 'greetings'],
    reply:
      'Hello! Welcome to Innova Tech. You can ask me about any of our products, live catalog pricing, capacities, supported crops, power usage, warranty, installation, or how to request a quote.',
  },
  {
    id: 'catalog',
    phrases: [
      'what products', 'list products', 'all products', 'current systems',
      'available models', 'which models', 'your machines', 'product catalog', 'compare products',
    ],
    keywords: ['products', 'catalog', 'list', 'models', 'machines', 'systems', 'available', 'compare'],
    dynamicType: 'catalog',
  },
  {
    id: 'upcoming',
    phrases: ['upcoming releases', 'upcoming products', 'new products', 'coming soon', 'future models'],
    keywords: ['upcoming', 'coming', 'release', 'releases', 'future', 'teaser', 'soon'],
    dynamicType: 'upcoming',
  },
  {
    id: 'size',
    phrases: ['room size', 'how big', 'square feet', 'sq ft', 'what size', 'capacity range', 'which model'],
    keywords: [
      'size', 'room', 'square', 'sqft', 'dimension', 'dimensions', 'space',
      'capacity', 'volume', 'kg', 'liter', 'liters', 'cabinet', 'walk-in', 'walkin', 'desktop',
    ],
    dynamicType: 'size',
  },
  {
    id: 'crops',
    phrases: ['what can it dry', 'which crops', 'suitable for drying', 'what produce', 'can i dry'],
    keywords: [
      'crop', 'crops', 'fruit', 'fruits', 'jackfruit', 'banana', 'mango', 'pineapple',
      'coconut', 'vegetable', 'vegetables', 'spice', 'spices', 'pepper', 'turmeric',
      'ginger', 'cardamom', 'herb', 'herbs', 'seed', 'seeds', 'nut', 'nuts', 'tuber',
      'grain', 'grains', 'botanical', 'medicinal', 'produce', 'food', 'dehydrate', 'drying',
    ],
    reply:
      'Our dryers handle 30+ produce categories: tropical fruits (jackfruit, banana, mango, pineapple), vegetables, spices & herbs (pepper, turmeric, cardamom, ginger), plantations (coconut, coffee, tea), grains, nuts, tubers, and medicinal botanicals.',
  },
  {
    id: 'price',
    phrases: ['how much', 'starting price', 'what is the price', 'price list', 'cost of', 'get a quote'],
    keywords: [
      'price', 'pricing', 'cost', 'buy', 'purchase', 'rate', 'rates', 'budget',
      'money', 'dollar', 'usd', 'inr', 'rupee', 'rupees', 'discount',
      'quote', 'quotation', 'expensive', 'cheap', 'affordable',
    ],
    dynamicType: 'price',
    isWhatsAppRedirect: true,
  },
  {
    id: 'energy',
    phrases: ['how much energy', 'power consumption', 'electricity bill', 'how many watts', 'power supply'],
    keywords: [
      'energy', 'power', 'watt', 'watts', 'kilowatt', 'kw', 'electricity',
      'electric', 'consumption', 'efficient', 'efficiency', 'bill', 'heat-pump',
      'heatpump', 'phase', 'three-phase', 'voltage',
    ],
    dynamicType: 'energy',
  },
  {
    id: 'performance',
    phrases: ['shelf life', 'moisture reduction', 'temperature range', 'how hot', 'how long does it take'],
    keywords: [
      'temperature', 'temp', 'heat', 'moisture', 'humidity', 'shelf', 'life',
      'spoilage', 'nutrition', 'vitamin', 'vitamins', 'color', 'flavor', 'flavour',
      'hygiene', 'ss304', 'ss316', 'stainless', 'pid', 'sensor', 'airflow',
    ],
    reply:
      'Our dryers operate from ambient up to 90°C (±1°C PID accuracy) with active electronic humidity control and balanced laminar airflow. Gentle 38°C–55°C drying preserves natural color, vitamins, and flavor while reducing moisture to 4%–8% and extending shelf life to 12+ months.',
  },
  {
    id: 'warranty',
    phrases: ['warranty period', 'after sales', 'technical support', 'service support'],
    keywords: [
      'warranty', 'guarantee', 'support', 'parts', 'repair', 'service',
      'breakdown', 'diagnostics', 'spare', 'spares',
    ],
    dynamicType: 'warranty',
  },
  {
    id: 'installation',
    phrases: ['how to install', 'custom build', 'custom design', 'do you train', 'commissioning', 'how to maintain'],
    keywords: [
      'install', 'installation', 'setup', 'commissioning', 'skid', 'training',
      'operate', 'operation', 'manual', 'maintenance', 'maintain', 'clean', 'cleaning',
      'custom', 'cooperative', 'cooperatives', 'factory', 'delivery', 'shipping',
    ],
    reply:
      'Units arrive as factory-assembled, skid-mounted systems for rapid commissioning with a straightforward electrical connection. Routine maintenance only requires periodic tray/chamber cleaning and filter checks. We also custom-engineer volume chambers for agricultural cooperatives.',
  },
  {
    id: 'about',
    phrases: ['who are you', 'about innova tech', 'about company', 'what is innova tech'],
    keywords: [
      'about', 'company', 'innova', 'innovatech', 'ihrd', 'earn', 'team',
      'leadership', 'established', 'background', 'story',
    ],
    reply:
      'Innova Tech is a student-led industrial machinery manufacturing and applied R&D initiative under the IHRD "Earn While Learn" framework (established March 12, 2026), building commercial dehydration and preservation systems.',
  },
  {
    id: 'contact',
    phrases: ['how to contact', 'contact details', 'where are you located', 'phone number', 'email address'],
    keywords: [
      'contact', 'phone', 'call', 'number', 'email', 'mail', 'address',
      'location', 'where', 'kochi', 'kerala', 'india', 'office', 'visit',
      'hours', 'whatsapp', 'talk', 'human', 'engineer', 'sales',
    ],
    reply:
      'You can reach us through the Contact Us page, or chat directly with our engineering & sales team on WhatsApp using the button below. Working hours are Mon–Sat, 9:00 AM – 6:00 PM.',
    isWhatsAppRedirect: true,
  },
];

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isFuzzyMatch(token, keyword) {
  if (token === keyword) return true;
  if (token.length >= 4 && keyword.length >= 4) {
    if (token.includes(keyword) || keyword.includes(token)) return true;
    if (Math.abs(token.length - keyword.length) <= 1 && token.length >= 5) {
      let mismatches = 0;
      const minLen = Math.min(token.length, keyword.length);
      for (let i = 0; i < minLen; i++) {
        if (token[i] !== keyword[i]) mismatches++;
      }
      if (mismatches + Math.abs(token.length - keyword.length) <= 1) return true;
    }
  }
  return false;
}

function findMatchingProduct(normalized, tokens, products) {
  if (!Array.isArray(products) || products.length === 0) return null;

  let bestProduct = null;
  let bestScore = 0;

  for (const product of products) {
    const name = normalize(product.name || '');
    const slug = normalize((product.slug?.current || '').replace(/-/g, ' '));
    let score = 0;

    if (name && normalized.includes(name)) score += 10;
    if (slug && normalized.includes(slug)) score += 8;

    const nameWords = name.split(' ').filter((w) => w.length >= 3 && w !== 'calor' && w !== 'innova' && w !== 'tech');
    for (const word of nameWords) {
      if (tokens.some((t) => isFuzzyMatch(t, word))) {
        score += 4;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestProduct = product;
    }
  }

  return bestScore >= 4 ? bestProduct : null;
}

function buildProductReply(product, normalized, tokens) {
  const hasAny = (kws) => kws.some((kw) => tokens.some((t) => isFuzzyMatch(t, kw)) || normalized.includes(kw));

  if (product.status === 'upcoming') {
    const parts = [`${product.name} is an upcoming release`];
    if (product.badge) parts[0] += ` (${product.badge})`;
    if (product.releaseDateText) parts.push(product.releaseDateText);
    if (product.desc) parts.push(product.desc);
    return {
      text: `${parts.join('. ')}. You can contact our team on WhatsApp for early updates or pre-release inquiries!`,
      isWhatsAppRedirect: true,
    };
  }

  if (hasAny(['price', 'cost', 'buy', 'rate', 'quote', 'discount', 'much'])) {
    return {
      text: product.price
        ? `${product.name} starts at ${product.price}. For custom sizing, volume discounts, or shipping, click "Chat on WhatsApp" below or visit the Get Quote page.`
        : `Pricing for ${product.name} is available on request. Click "Chat on WhatsApp" below for a custom quotation.`,
      isWhatsAppRedirect: true,
    };
  }

  if (hasAny(['capacity', 'output', 'volume', 'batch', 'kg', 'liter'])) {
    return {
      text: product.capacity
        ? `${product.name} capacity: ${product.capacity}.${product.sizing ? ` Ideal room sizing: ${product.sizing}.` : ''}`
        : `${product.name}: ${product.desc || 'Contact our engineering team on WhatsApp for exact capacity specifications.'}`,
      isWhatsAppRedirect: !product.capacity,
    };
  }

  if (hasAny(['size', 'room', 'sizing', 'space', 'sqft', 'square', 'dimension'])) {
    const useCaseText = Array.isArray(product.useCases) && product.useCases.length > 0
      ? ` Ideal for: ${product.useCases.slice(0, 3).join(', ')}.`
      : '';
    return {
      text: product.sizing
        ? `${product.name} ideal room sizing: ${product.sizing}.${product.capacity ? ` Capacity: ${product.capacity}.` : ''}${useCaseText}`
        : `${product.name}: ${product.desc || 'Contact us for room sizing recommendations.'}`,
      isWhatsAppRedirect: false,
    };
  }

  if (hasAny(['energy', 'power', 'watt', 'kilowatt', 'kw', 'electricity', 'consumption'])) {
    return {
      text: product.energy
        ? `${product.name} energy rating & consumption: ${product.energy}.`
        : `Innova Tech heat-pump systems recycle thermal energy to reduce electricity bills by up to 45%. Contact us for ${product.name}'s exact power rating.`,
      isWhatsAppRedirect: !product.energy,
    };
  }

  if (hasAny(['warranty', 'guarantee', 'support', 'repair'])) {
    return {
      text: product.warranty
        ? `${product.name} warranty: ${product.warranty}.`
        : `We offer commercial warranty and technical support on ${product.name}. Contact our team for full coverage details.`,
      isWhatsAppRedirect: false,
    };
  }

  if (hasAny(['install', 'installation', 'setup', 'commissioning'])) {
    return {
      text: product.installation
        ? `${product.name} installation: ${product.installation}`
        : `${product.name} is designed for straightforward commissioning. Reach out to our team on WhatsApp for site requirements.`,
      isWhatsAppRedirect: !product.installation,
    };
  }

  if (hasAny(['maintenance', 'maintain', 'clean', 'service'])) {
    return {
      text: product.maintenance
        ? `${product.name} maintenance: ${product.maintenance}`
        : `${product.name} requires minimal routine maintenance such as periodic tray cleaning and airflow checks.`,
      isWhatsAppRedirect: false,
    };
  }

  if (hasAny(['spec', 'specs', 'specification', 'feature', 'features', 'advantage'])) {
    const specList = Array.isArray(product.specs) && product.specs.length > 0
      ? `Key specs: ${product.specs.join('; ')}.`
      : '';
    const featList = Array.isArray(product.features) && product.features.length > 0
      ? ` Features: ${product.features.join('; ')}.`
      : '';
    if (specList || featList) {
      return {
        text: `${product.name} — ${specList}${featList}`.trim(),
        isWhatsAppRedirect: false,
      };
    }
  }

  // Full product summary
  const summaryParts = [
    product.tagline ? `${product.name} (${product.tagline})` : product.name,
    product.desc || product.overview || '',
    product.capacity ? `Capacity: ${product.capacity}` : '',
    product.sizing ? `Sizing: ${product.sizing}` : '',
    product.energy ? `Energy: ${product.energy}` : '',
    product.price ? `Starting Price: ${product.price}` : '',
  ].filter(Boolean);

  return {
    text: summaryParts.join(' | '),
    isWhatsAppRedirect: false,
  };
}

function buildDynamicIntentReply(dynamicType, products) {
  const current = Array.isArray(products)
    ? products.filter((p) => !p.status || p.status === 'current')
    : [];
  const upcoming = Array.isArray(products)
    ? products.filter((p) => p.status === 'upcoming')
    : [];

  if (dynamicType === 'catalog') {
    if (current.length > 0) {
      const list = current
        .map((p) => `${p.name}${p.capacity ? ` (${p.capacity})` : ''}${p.price ? ` — ${p.price}` : ''}`)
        .join('; ');
      return `Our current systems on the Products page: ${list}. Ask me about any specific model for full specs!`;
    }
    return 'Our catalog includes Calor Mega, Calor Standard, and Calor Mini. Visit the Products page or ask me about any model!';
  }

  if (dynamicType === 'upcoming') {
    if (upcoming.length > 0) {
      const list = upcoming
        .map((p) => `${p.name}${p.badge ? ` [${p.badge}]` : ''}${p.releaseDateText ? `: ${p.releaseDateText}` : ''}`)
        .join('; ');
      return `Upcoming releases: ${list}.`;
    }
    return 'We are continuously developing new solar-hybrid and industrial dehydration models. Check the Products dropdown for upcoming releases!';
  }

  if (dynamicType === 'size') {
    const withSizing = current.filter((p) => p.sizing || p.capacity);
    if (withSizing.length > 0) {
      return withSizing
        .map((p) => `${p.name}: ${[p.sizing && `Sizing: ${p.sizing}`, p.capacity && `Capacity: ${p.capacity}`].filter(Boolean).join(', ')}`)
        .join(' | ');
    }
    return 'The Calor Mega supports walk-in 10x10 ft spaces up to 1,000 sq ft, Calor Standard supports up to 350 sq ft, and Calor Mini fits on a desk for up to 80 sq ft.';
  }

  if (dynamicType === 'price') {
    const withPrice = current.filter((p) => p.price);
    if (withPrice.length > 0) {
      const list = withPrice.map((p) => `${p.name} starts at ${p.price}`).join('; ');
      return `Current starting prices: ${list}. For custom cooperative pricing or volume discounts, click "Chat on WhatsApp" below.`;
    }
    return 'Our catalog prices start at $1,800 (Calor Mini), $4,200 (Calor Standard), and $12,500 (Calor Mega). Click "Chat on WhatsApp" for a custom quote.';
  }

  if (dynamicType === 'energy') {
    const withEnergy = current.filter((p) => p.energy);
    if (withEnergy.length > 0) {
      const list = withEnergy.map((p) => `${p.name}: ${p.energy}`).join('; ');
      return `Innova Tech heat-pump systems recycle thermal energy, lowering electricity bills by up to 45%. Ratings: ${list}.`;
    }
    return 'Innova Tech systems recycle thermal energy, lowering electricity bills by up to 45% (Calor Mega ~3.2 kW, Calor Standard ~1.2 kW, Calor Mini ~0.45 kW).';
  }

  if (dynamicType === 'warranty') {
    const withWarranty = current.filter((p) => p.warranty);
    if (withWarranty.length > 0) {
      return withWarranty.map((p) => `${p.name}: ${p.warranty}`).join(' | ');
    }
    return 'We offer a 2-Year Premium Commercial Warranty for the Calor Mega and Calor Standard (with certified on-site diagnostics and parts), and a 1-Year Limited Parts & Repair warranty for the Calor Mini.';
  }

  return '';
}

export function getChatbotReply(userText, products = []) {
  const normalized = normalize(userText);
  if (!normalized) {
    return {
      text: 'Please type a question or pick one of the suggested topics above.',
      isWhatsAppRedirect: false,
    };
  }

  const tokens = normalized.split(' ');

  // 1. Check if the user is asking about a specific product from Sanity
  const matchedProduct = findMatchingProduct(normalized, tokens, products);
  if (matchedProduct) {
    return buildProductReply(matchedProduct, normalized, tokens);
  }

  // 2. Otherwise match general intents
  let bestIntent = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    let score = 0;

    for (const phrase of intent.phrases) {
      if (normalized.includes(phrase)) {
        score += 3;
      }
    }

    for (const kw of intent.keywords) {
      if (tokens.some((t) => isFuzzyMatch(t, kw))) {
        score += 1.5;
      } else if (kw.length >= 4 && normalized.includes(kw)) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore >= 1.5) {
    const text = bestIntent.dynamicType
      ? buildDynamicIntentReply(bestIntent.dynamicType, products)
      : bestIntent.reply;
    return {
      text,
      isWhatsAppRedirect: Boolean(bestIntent.isWhatsAppRedirect),
    };
  }

  return {
    text: 'I want to make sure you get an accurate answer for that specific inquiry. Please reach out directly to our engineering and sales team on WhatsApp or visit the Contact Us page!',
    isWhatsAppRedirect: true,
  };
}
