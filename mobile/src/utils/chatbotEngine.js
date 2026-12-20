export const SUGGESTED_QUESTIONS = [
  'What size room does Calor Mega support?',
  'Which crops are suitable for drying?',
  'What is the starting price?',
  'How much energy is consumed?',
  'What is the temperature & shelf life?',
  'What warranty & support do you offer?',
  'How does installation & custom sizing work?',
  'How can I contact you or get a quote?',
];

const INTENTS = [
  {
    id: 'greeting',
    phrases: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'],
    keywords: ['hi', 'hello', 'hey', 'greetings'],
    reply:
      'Hello! Welcome to Innova Tech. Ask me anything about our dehydration systems, supported crops, pricing, power usage, temperature control, warranty, or how to request a custom quote.',
  },
  {
    id: 'size',
    phrases: ['room size', 'how big', 'square feet', 'sq ft', 'what size', 'capacity range', 'which model'],
    keywords: [
      'size', 'room', 'square', 'sqft', 'dimension', 'dimensions', 'space',
      'mega', 'standard', 'mini', 'capacity', 'volume', 'kg', 'liter', 'liters',
      'cabinet', 'walk-in', 'walkin', 'desktop', 'model', 'models',
    ],
    reply:
      'The Calor Mega is a walk-in 10x10 ft insulated room supporting up to 1,000 sq ft (1,200L / 24 hrs, 50–1,000+ kg batches). The Calor Standard is a commercial drying cabinet for up to 350 sq ft (350L / 24 hrs), and the Calor Mini is a precision desktop unit for up to 80 sq ft (80L / 24 hrs).',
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
      'money', 'dollar', 'usd', 'inr', 'rupee', 'rupees', 'catalog', 'discount',
      'quote', 'quotation', 'expensive', 'cheap', 'affordable',
    ],
    reply:
      'Catalog starting prices: Calor Mega starts at $12,500, Calor Standard starts at $4,200, and Calor Mini starts at $1,800. For custom cooperative sizing, volume discounts, or shipping, use the Get Quote page or click "Chat on WhatsApp" below.',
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
    reply:
      'Innova Tech heat-pump systems recycle thermal energy, cutting electricity usage by up to 45%. Average draw: Calor Mega ~3.2 kW, Calor Standard ~1.2 kW, and Calor Mini ~0.45 kW (simple three-phase connection for industrial units).',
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
      'maintenance', 'breakdown', 'diagnostics', 'spare', 'spares',
    ],
    reply:
      'We provide a 2-Year Premium Commercial Warranty on the Calor Mega and Calor Standard (including certified on-site diagnostics and parts), and a 1-Year Limited Parts & Repair warranty on the Calor Mini.',
  },
  {
    id: 'installation',
    phrases: ['how to install', 'custom build', 'custom design', 'do you train', 'commissioning'],
    keywords: [
      'install', 'installation', 'setup', 'commissioning', 'skid', 'training',
      'operate', 'operation', 'manual', 'custom', 'cooperative', 'cooperatives',
      'factory', 'delivery', 'shipping',
    ],
    reply:
      'Units arrive as factory-assembled, skid-mounted systems for rapid commissioning with a straightforward electrical connection. We also custom-engineer volume chambers for agricultural cooperatives and provide operator guidance.',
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
      'You can reach us through the Contact Us page, or chat directly with our engineering & sales team on WhatsApp using the button below. Working hours are Mon–Sat, 9:00 AM – 6:00 PM (Industrial Estate, Kochi, Kerala, India).',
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
    // Allow 1-character typo for words of length >= 5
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

export function getChatbotReply(userText) {
  const normalized = normalize(userText);
  if (!normalized) {
    return {
      text: 'Please type a question or pick one of the suggested topics above.',
      isWhatsAppRedirect: false,
    };
  }

  const tokens = normalized.split(' ');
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
    return {
      text: bestIntent.reply,
      isWhatsAppRedirect: Boolean(bestIntent.isWhatsAppRedirect),
    };
  }

  return {
    text: 'I want to make sure you get an accurate answer for that specific inquiry. Please reach out directly to our engineering and sales team on WhatsApp or visit the Contact Us page!',
    isWhatsAppRedirect: true,
  };
}
