// B2B landing pages (Solutions / Development / White Label / Industries).
// Copy follows the "Website repositioning & redesign blueprint" v1.0
// (05 Dec 2026). Editorial boundaries from that document apply here:
//   - no client logos, certifications, cost-saving numbers or response-time promises;
//   - no claim that Meterbolic manufactures or supplies CGM/CLM sensors;
//   - readiness is "Discuss options" until the product owner approves a label;
//   - CLM expands to "Continuous Lactate Meter".
// Rendered by components/B2BPage.tsx.
import type { FaqItem } from '@/lib/seo';

export const ENQUIRY_PATH = '/partner-with-us';
export const enquiry = (interest: string) => `${ENQUIRY_PATH}?interest=${interest}`;

export type B2BItem = { id?: string; title: string; body: string; href?: string; cta?: string; tag?: string };
export type B2BSection =
  | { kind: 'cards'; id?: string; eyebrow?: string; heading: string; intro?: string; cols?: 2 | 3 | 4; items: B2BItem[] }
  | { kind: 'steps'; id?: string; eyebrow?: string; heading: string; intro?: string; items: { title: string; body: string }[] }
  | { kind: 'rows'; id?: string; eyebrow?: string; heading: string; intro?: string; rows: [string, string][] }
  | { kind: 'note'; id?: string; heading: string; body: string; href?: string; cta?: string };

export interface B2BPageSpec {
  path: string;
  crumbs: { name: string; path: string }[];
  title: string;
  description: string;
  kicker: string;
  h1: string;
  h1Accent?: string;
  intro: string;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
  sections: B2BSection[];
  faq?: FaqItem[];
  closing: { heading: string; body: string; cta: { label: string; href: string } };
}

const DISCUSS = 'Discuss options';
const SOL = { name: 'Solutions', path: '/solutions' };
const WL = { name: 'White Label', path: '/white-label' };

const DELIVERY_STEPS = [
  { title: 'Discover', body: 'Users, workflows, data, integrations and the obligations that apply to your intended use.' },
  { title: 'Design', body: 'Experience, architecture and scope, agreed before development begins.' },
  { title: 'Develop', body: 'Built in milestones, with working software to review along the way.' },
  { title: 'Validate', body: 'Testing against the agreed scope, including security and data handling.' },
  { title: 'Deploy & support', body: 'Release, monitoring and change control under agreed terms.' },
];

const GOVERNANCE_NOTE: B2BSection = {
  kind: 'note',
  heading: 'Privacy, security and regulatory requirements',
  body:
    'We design healthcare solutions with privacy, security and regulatory requirements in mind. During discovery, we identify the relevant obligations, data roles and technical controls for your intended deployment.',
  href: '/trust',
  cta: 'Explore trust & security',
};

const WL_PAGE_SECTIONS = (useCases: B2BItem[], features: [string, string][], limits: string): B2BSection[] => [
  { kind: 'cards', heading: 'Use cases', cols: 3, items: useCases },
  {
    kind: 'rows',
    heading: 'Features and readiness',
    intro: 'Each item is confirmed for your chosen device and market during discovery. Until then the answer is: discuss options.',
    rows: features,
  },
  {
    kind: 'cards',
    heading: 'Branding and deployment',
    cols: 3,
    items: [
      { title: 'Your brand', body: 'Logo, palette, terminology and, where scoped, your own domain and app listings.' },
      { title: 'Integration', body: 'Connection through the device maker’s authorised API or SDK, subject to its data licence.' },
      { title: 'Implementation and support', body: 'Setup, training, releases and issue escalation, agreed by contract.' },
    ],
  },
  { kind: 'note', heading: 'Limitations and data governance', body: limits, href: '/trust', cta: 'Explore trust & security' },
];

export const B2B_PAGES: B2BPageSpec[] = [
  // ─── Solutions ─────────────────────────────────────────────────────
  {
    path: '/solutions',
    crumbs: [SOL],
    title: 'Connected Healthcare Solutions | Meterbolic',
    description:
      'Clinical automation, healthcare AI, connected health and enterprise solutions from Meterbolic, built on clinical understanding and engineering.',
    kicker: 'Solutions',
    h1: 'One healthcare partner.',
    h1Accent: 'Multiple ways to innovate',
    intro:
      'We design technology around the people who use it, from patients and clinicians to product teams and healthcare organisations.',
    cta: { label: 'Partner with us', href: enquiry('partnership') },
    secondary: { label: 'See who we help', href: '/industries' },
    sections: [
      {
        kind: 'cards',
        heading: 'Our solutions',
        cols: 2,
        items: [
          { title: 'Clinical automation', body: 'Connect onboarding, monitoring, reporting and follow-up.', href: '/solutions/clinical-automation', cta: 'Explore practice solutions' },
          { title: 'Healthcare AI', body: 'Turn complex data into accessible insights and reviewable workflows.', href: '/solutions/healthcare-ai', cta: 'Healthcare AI' },
          { title: 'Connected health', body: 'Device ecosystems and data pipelines behind a single patient or customer experience.', href: '/solutions/connected-health', cta: 'Connected health' },
          { title: 'Enterprise solutions', body: 'Configurable platforms, integration, security review and deployment for complex organisations.', href: '/solutions/enterprise', cta: 'Enterprise' },
        ],
      },
      {
        kind: 'cards',
        heading: 'More ways to work with us',
        cols: 3,
        items: [
          { title: 'Custom development', body: 'Purpose-designed digital health platforms, companion apps and integrations.', href: '/development', cta: 'Development services' },
          { title: 'White-label platforms', body: 'A branded connected health experience on a tailored technology foundation.', href: '/white-label', cta: 'White label' },
          { title: 'Meo Care', body: 'Our existing practitioner-facing platform: a practical entry point to clinic technology.', href: '/personal-health#meo-care', cta: 'See Meo Care' },
        ],
      },
      GOVERNANCE_NOTE,
    ],
    closing: {
      heading: 'Let’s build what’s next in healthcare.',
      body: 'Whether you are developing a medical product or modernising your practice, tell us what you want to achieve.',
      cta: { label: 'Discuss your project', href: enquiry('partnership') },
    },
  },
  {
    path: '/solutions/clinical-automation',
    crumbs: [SOL, { name: 'Clinical automation', path: '/solutions/clinical-automation' }],
    title: 'Clinical Workflow Automation for Healthcare | Meterbolic',
    description:
      'Bring patient onboarding, monitoring and practitioner review together with configurable tools that keep practitioners in control.',
    kicker: 'Clinical automation',
    h1: 'Connected workflows for',
    h1Accent: 'modern healthcare practices',
    intro:
      'Bring patient onboarding, monitoring and practitioner review together with configurable tools that support your team. Reduce manual handoffs and spend more time on meaningful patient interactions.',
    cta: { label: 'Discuss your practice workflow', href: enquiry('automation') },
    secondary: { label: 'See Meo Care', href: '/personal-health#meo-care' },
    sections: [
      {
        kind: 'steps',
        eyebrow: 'Less administration. More time for care.',
        heading: 'One connected patient journey.',
        intro: 'Registration, measurements, review and follow-up in a single workflow, with practitioners in control at each step.',
        items: [
          { title: 'Invite', body: 'Branded registration from your practice.' },
          { title: 'Consent', body: 'Consent captured and recorded as its own step.' },
          { title: 'Assessment', body: 'Forms and history gathered before the first review.' },
          { title: 'Data capture', body: 'Readings from forms and supported devices.' },
          { title: 'Practitioner review', body: 'A timeline and draft summary for sign-off.' },
          { title: 'Report & follow-up', body: 'Reports, reminders and next steps.' },
        ],
      },
      {
        kind: 'rows',
        heading: 'Workflows and safeguards',
        intro: 'Proposed functionality. Each capability is validated and scoped with you before it is built or switched on.',
        rows: [
          ['Invite & onboard', 'Branded registration, consent, eligibility and patient identity; document approvals and role access.'],
          ['Collect & connect', 'Forms and supported devices; validation, units, timestamps, missing-data indicators and consent records.'],
          ['Review & report', 'Patient timeline, cohort filters, AI-assisted draft summary, practitioner sign-off and report history.'],
          ['Follow-up', 'Configurable reminders, task assignment, messages and escalation routing. No emergency monitoring unless validated and contracted.'],
          ['Operations', 'Appointment, billing and CRM integration if scoped; consent-aware communication and business reports.'],
          ['Enterprise rollout', 'Tenant isolation, SSO options, audit logs, integrations, service-level expectations, migration and support.'],
        ],
      },
      {
        kind: 'cards',
        heading: 'Where to start',
        cols: 2,
        items: [
          { title: 'Start with Meo Care', body: 'Our existing practitioner platform: patient onboarding, a practitioner dashboard and branded reports.', href: '/personal-health#meo-care', cta: 'See Meo Care' },
          { title: 'Scope a custom workflow', body: 'Where your practice needs something Meo Care does not cover, we scope it as a custom engagement.', href: enquiry('automation'), cta: 'Discuss your workflow' },
        ],
      },
      GOVERNANCE_NOTE,
    ],
    closing: {
      heading: 'Less administration. More time for care.',
      body: 'Tell us how your practice works today and where the manual handoffs are.',
      cta: { label: 'Discuss your practice workflow', href: enquiry('automation') },
    },
  },
  {
    path: '/solutions/healthcare-ai',
    crumbs: [SOL, { name: 'Healthcare AI', path: '/solutions/healthcare-ai' }],
    title: 'Healthcare AI with Human Review | Meterbolic',
    description:
      'AI assistants, reporting and data interpretation for healthcare, designed with validation, provenance and human review.',
    kicker: 'Healthcare AI',
    h1: 'AI that supports the people',
    h1Accent: 'who make the decisions',
    intro:
      'We turn complex health data into accessible insights and reviewable workflows. AI assists; a qualified person reviews. We do not build autonomous clinical decision-making.',
    cta: { label: 'Discuss your AI use case', href: enquiry('development') },
    secondary: { label: 'See Meo AI', href: '/app' },
    sections: [
      {
        kind: 'cards',
        heading: 'What we build',
        cols: 3,
        items: [
          { title: 'Assistants', body: 'Conversational help that explains results in plain language, within defined limits.' },
          { title: 'Report drafting', body: 'Draft summaries and reports prepared for practitioner sign-off.' },
          { title: 'Data interpretation', body: 'Trends and patterns across mixed sources, with the source of each value preserved.' },
        ],
      },
      {
        kind: 'rows',
        heading: 'How we approach AI safety',
        rows: [
          ['Intended user and limits', 'Defined before development, and stated to the user.'],
          ['Validation', 'Measured against representative data, with errors recorded.'],
          ['Provenance', 'Where each value came from stays attached to it.'],
          ['Versioning', 'Models and prompts are versioned so outputs can be traced.'],
          ['Human review', 'Escalation routes and sign-off by a qualified person.'],
        ],
      },
      {
        kind: 'note',
        heading: 'We use it ourselves',
        body: 'Meo AI, our own product, explains metabolic readings in plain English and tells people to see a clinician when something is unusual. It does not diagnose or prescribe.',
        href: '/app',
        cta: 'Explore Meo AI',
      },
    ],
    closing: {
      heading: 'Have data that is hard to act on?',
      body: 'Tell us what your users need to understand, and who reviews it.',
      cta: { label: 'Discuss your AI use case', href: enquiry('development') },
    },
  },
  {
    path: '/solutions/connected-health',
    crumbs: [SOL, { name: 'Connected health', path: '/solutions/connected-health' }],
    title: 'Connected Health & Device Ecosystems | Meterbolic',
    description:
      'Connect devices, apps and practitioner tools into one experience. Device integrations are confirmed per device during discovery.',
    kicker: 'Connected health',
    h1: 'Devices, data and people,',
    h1Accent: 'connected',
    intro:
      'A reading is only useful when it reaches the right person in a form they can act on. We connect devices, applications and practitioner tools into one experience.',
    cta: { label: 'Explore device integration', href: enquiry('development') },
    secondary: { label: 'White-label options', href: '/white-label' },
    sections: [
      {
        kind: 'cards',
        heading: 'What a connected experience involves',
        cols: 3,
        items: [
          { title: 'Device connection', body: 'Through the device maker’s authorised SDK or API, including Bluetooth where the device supports it.' },
          { title: 'Data pipeline', body: 'Normalised units, timestamps, quality flags and handling for gaps and sync.' },
          { title: 'Experience', body: 'Patient and practitioner views built on the same data.' },
        ],
      },
      {
        kind: 'cards',
        heading: 'Our own connected products',
        intro: 'We build healthcare technology because we use it ourselves.',
        cols: 3,
        items: [
          { title: 'Digital Lipid Meter', body: 'Our existing finger-prick lipid product.', href: '/products/lipid-meter', cta: 'View the meter' },
          { title: 'Meo AI', body: 'The app that brings readings together and explains them.', href: '/app', cta: 'Explore Meo AI' },
          { title: 'KRAFT Test', body: 'Insulin-response testing, by appointment.', href: '/kraft-test', cta: 'About the KRAFT Test' },
        ],
      },
      {
        kind: 'note',
        heading: 'Which devices are supported?',
        body: 'It depends on the device maker’s API or SDK and its data licence. We confirm compatibility for your chosen device during discovery rather than publish a general list.',
        href: enquiry('development'),
        cta: DISCUSS,
      },
    ],
    closing: {
      heading: 'Building around a device?',
      body: 'Tell us which device and which users, and we will tell you what is feasible.',
      cta: { label: 'Explore device integration', href: enquiry('development') },
    },
  },
  {
    path: '/solutions/enterprise',
    crumbs: [SOL, { name: 'Enterprise', path: '/solutions/enterprise' }],
    title: 'Enterprise Healthcare Technology | Meterbolic',
    description:
      'Configurable healthcare platforms, integration discovery, privacy and safety review and quote-led deployment for complex organisations.',
    kicker: 'Enterprise solutions',
    h1: 'Healthcare technology designed for',
    h1Accent: 'complex organisations',
    intro:
      'For hospitals, pharma, insurers, employers and research organisations: configurable platforms, integration, security review and deployment, scoped to your governance.',
    cta: { label: 'Discuss enterprise requirements', href: enquiry('enterprise') },
    sections: [
      {
        kind: 'cards',
        heading: 'How an enterprise engagement is shaped',
        cols: 3,
        items: [
          { title: 'Organisation needs', body: 'Programme goals, users, sites and the decisions the technology has to support.' },
          { title: 'Configurable architecture', body: 'Tenancy, roles and features agreed for your deployment.' },
          { title: 'Integration discovery', body: 'Which systems need to connect, what they expose, and what consent covers.' },
          { title: 'Privacy and safety review', body: 'Data roles, lawful basis, intended use and controls, identified with your owners.' },
          { title: 'Delivery model', body: 'Quote-led deployment with agreed service levels and change control.' },
          { title: 'Procurement', body: 'Security and diligence materials shared through an agreed diligence process.' },
        ],
      },
      GOVERNANCE_NOTE,
      {
        kind: 'note',
        heading: 'What we will not promise up front',
        body: 'We do not promise a particular standard or hosting region for every deployment. Those are agreed per engagement and written into the contract.',
      },
    ],
    closing: {
      heading: 'Talk to the enterprise team.',
      body: 'Share your requirements and governance constraints and we will scope a discovery.',
      cta: { label: 'Discuss enterprise requirements', href: enquiry('enterprise') },
    },
  },

  // ─── Development ───────────────────────────────────────────────────
  {
    path: '/development',
    crumbs: [{ name: 'Development', path: '/development' }],
    title: 'Healthcare Software Development | Meterbolic',
    description:
      'A development partner for connected medical and wellness applications: medical software, mobile and web apps, AI and data, device integration, interoperability and secure cloud.',
    kicker: 'Meterbolic Development',
    h1: 'A development partner',
    h1Accent: 'built for healthcare',
    intro:
      'Design and deliver connected medical and wellness applications with a team that understands health data, real-world workflows and product engineering. We scope the solution, integration, safety and regulatory needs with you before development begins.',
    cta: { label: 'Discuss your project', href: enquiry('development') },
    secondary: { label: 'See our own products', href: '/personal-health' },
    sections: [
      {
        kind: 'cards',
        id: 'services',
        eyebrow: 'Your healthcare vision. Our engineering expertise.',
        heading: 'Services',
        intro:
          'We work alongside your team to design, build and maintain digital health products, from early concepts to enterprise deployments.',
        cols: 3,
        items: [
          { id: 'medical-software', title: 'Medical software', body: 'Patient portals, dashboards, admin platforms and enterprise SaaS, with role models, workflows and integration designed in.' },
          { id: 'mobile-web-apps', title: 'Mobile & web applications', body: 'iOS, Android, responsive web and companion apps: onboarding, usability, notifications, accessibility and release processes.' },
          { id: 'ai-data', title: 'AI & data engineering', body: 'Data pipelines, retrieval, assistive AI, report drafting, evaluation, model versioning and human oversight. No autonomous clinical decisions.' },
          { id: 'device-integration', title: 'Medical device integration', body: 'Device SDK and API access, Bluetooth where supported, data normalisation, timestamps, quality flags, error handling, offline and sync behaviour.' },
          { id: 'interoperability', title: 'API & interoperability', body: 'Discovery of your EHR or CRM interface, consent, mapping, HL7/FHIR where the system supports it, sandbox testing, retries and audit events.' },
          { id: 'security-cloud', title: 'Security & cloud engineering', body: 'Threat modelling, identity, least privilege, deployment, monitoring, backup, incident handling and agreed data residency.' },
        ],
      },
      { kind: 'steps', id: 'process', eyebrow: 'From concept to connected healthcare', heading: 'How we deliver.', items: DELIVERY_STEPS },
      {
        kind: 'cards',
        heading: 'Proof in our own products',
        intro: 'These are products we designed, built and run ourselves.',
        cols: 3,
        items: [
          { title: 'Meo AI', body: 'Web, iPhone and Android app that explains metabolic readings.', href: '/app', cta: 'Explore Meo AI' },
          { title: 'Meo Care', body: 'Practitioner dashboard, patient onboarding and branded reports.', href: '/personal-health#meo-care', cta: 'See Meo Care' },
          { title: 'Connected devices', body: 'Device pages for the lipid meter and continuous sensors we sell.', href: '/products/lipid-meter', cta: 'View a device' },
        ],
      },
      {
        kind: 'note',
        heading: 'Scope, timeline and ownership',
        body: 'Scope, timeline, intellectual property and support are set out in the contract for each engagement. They are agreed with you, not fixed promises on a web page.',
      },
      GOVERNANCE_NOTE,
    ],
    faq: [
      { q: 'What can you build?', a: 'Patient and practitioner applications, clinical platforms, device companion apps, data and AI features, and the integrations between them. The scope is agreed in discovery.' },
      { q: 'Do you integrate with our existing systems?', a: 'We start with discovery of what your system exposes. We do not claim an integration until it has been verified in a sandbox.' },
      { q: 'How do we start?', a: 'Send a short enquiry describing what you want to achieve. We will be in touch to arrange a discovery conversation.' },
    ],
    closing: {
      heading: 'From concept to deployment.',
      body: 'Tell us about the product you want to build and the people who will use it.',
      cta: { label: 'Discuss your project', href: enquiry('development') },
    },
  },

  // ─── White label ───────────────────────────────────────────────────
  {
    path: '/white-label',
    crumbs: [WL],
    title: 'White-Label Health Platforms & Apps | Meterbolic',
    description:
      'Deliver a branded patient or customer experience with Meterbolic technology: companion applications, metabolic insights and practitioner workflows.',
    kicker: 'Meterbolic White Label',
    h1: 'Your brand,',
    h1Accent: 'connected health technology',
    intro:
      'Work with Meterbolic to deliver a branded patient or customer experience, from companion applications to metabolic insights and practitioner workflows. We define the compatible devices, feature set and deployment model together.',
    cta: { label: 'Request a white-label consultation', href: enquiry('white-label') },
    sections: [
      {
        kind: 'cards',
        id: 'portfolio',
        eyebrow: 'Your brand. Our technology.',
        heading: 'Portfolio',
        cols: 2,
        items: [
          { title: 'CGM', tag: DISCUSS, body: 'Continuous Glucose Monitor applications with glucose trend visualisation, compatible sensor connectivity and user-facing insights.', href: '/white-label/cgm', cta: 'CGM applications' },
          { title: 'CLM', tag: DISCUSS, body: 'Continuous Lactate Meter applications for lactate trends and performance or other validated use cases, depending on intended use.', href: '/white-label/clm', cta: 'CLM applications' },
          { title: 'Metabolic health', tag: DISCUSS, body: 'A branded experience for multiple biomarkers, health history, trends and AI-supported information.', href: '/white-label/metabolic-health', cta: 'Metabolic platform' },
          { title: 'Practitioner portal', tag: DISCUSS, body: 'Configurable patient onboarding, review dashboards and reports, building on the Meo Care model.', href: '/white-label/practitioner', cta: 'Practitioner platform' },
        ],
      },
      {
        kind: 'rows',
        id: 'layers',
        heading: 'What we agree with each partner',
        rows: [
          ['Brand & experience', 'Logo, palette, terminology, domain, app listings, onboarding, localisation and accessibility.'],
          ['Data & devices', 'Authorised sensor APIs or SDKs, data licence, units, sampling, calibration requirements, data quality and connectivity.'],
          ['Intelligence', 'Trend visualisation, approved metrics, configurable reports, validated AI outputs and intended-use limits.'],
          ['Practitioner / admin', 'Tenant boundaries, roles, permissions, patient consent, exports, review, dashboards and activity logs.'],
          ['Operations', 'Support model, training, app release ownership, uptime targets, integrations, upgrades and issue escalation.'],
          ['Commercial & legal', 'Setup and licence, IP rights, data ownership and roles, data processing terms, termination and export, device procurement.'],
        ],
      },
      {
        kind: 'cards',
        id: 'deployment',
        heading: 'Deployment choices',
        intro: 'Hosting, app-store ownership, data residency, sensor supply and support responsibilities are separated by contract.',
        cols: 3,
        items: [
          { title: 'Co-brand Meo', body: 'Use the existing Meo offering with your brand alongside, where it suits.' },
          { title: 'Partner-branded tenant', body: 'A configured tenant under your own brand.' },
          { title: 'Dedicated build', body: 'A dedicated application and infrastructure, scoped as a custom engagement.' },
        ],
      },
      {
        kind: 'note',
        heading: 'Devices and sensors',
        body: 'White-label work connects to compatible third-party sensors through their makers’ authorised interfaces. Meterbolic does not manufacture CGM or CLM sensors. The Digital Lipid Meter is a separate, existing finger-prick product.',
        href: '/products/lipid-meter',
        cta: 'View the Digital Lipid Meter',
      },
    ],
    faq: [
      { q: 'Can I use my own brand?', a: 'Yes. Logo, palette and terminology are configurable, and your own domain and app listings can be scoped.' },
      { q: 'Which devices are supported?', a: 'It depends on the device maker’s API or SDK and its data licence. We confirm compatibility for your chosen device during discovery.' },
      { q: 'Who owns the data?', a: 'Data ownership and the controller and processor roles are agreed in the contract for each deployment.' },
    ],
    closing: {
      heading: 'Your brand. Our technology.',
      body: 'Tell us your audience, your device and your market, and we will set out the options.',
      cta: { label: 'Request a white-label consultation', href: enquiry('white-label') },
    },
  },
  {
    path: '/white-label/cgm',
    crumbs: [WL, { name: 'CGM', path: '/white-label/cgm' }],
    title: 'White-Label CGM App Development | Meterbolic',
    description:
      'A companion application tailored to compatible Continuous Glucose Monitors, under your brand. Supported sensors and features are confirmed during discovery.',
    kicker: 'White label · CGM',
    h1: 'Branded continuous glucose',
    h1Accent: 'monitoring experiences',
    intro:
      'Explore a companion application tailored to compatible Continuous Glucose Monitors: glucose trends, device connection, notifications, reports and practitioner options, as supported by your chosen sensor.',
    cta: { label: 'Discuss CGM integration', href: enquiry('cgm') },
    sections: WL_PAGE_SECTIONS(
      [
        { title: 'Wellness and nutrition brands', body: 'Show customers how food, sleep and activity move their glucose.' },
        { title: 'Clinics and coaches', body: 'Review client trends between sessions.' },
        { title: 'Programmes', body: 'Glucose data inside a wider programme, with consent-aware reporting.' },
      ],
      [
        ['Supported sensor models', DISCUSS],
        ['Regional access', DISCUSS],
        ['API permissions and data access', DISCUSS],
        ['Refresh rate and data gaps', 'Set by the sensor; confirmed per device'],
        ['Intended use', 'Agreed and stated in the product'],
      ],
      'Sensor availability, calibration and accuracy are the device maker’s. The application presents the data the sensor provides and is not a substitute for professional medical testing.',
    ),
    closing: {
      heading: 'Planning a glucose experience?',
      body: 'Tell us which sensor and which market, and we will confirm what is feasible.',
      cta: { label: 'Discuss CGM integration', href: enquiry('cgm') },
    },
  },
  {
    path: '/white-label/clm',
    crumbs: [WL, { name: 'CLM', path: '/white-label/clm' }],
    title: 'Continuous Lactate Meter App Development | Meterbolic',
    description:
      'Applications built around compatible Continuous Lactate Meters for lactate trends in performance, exercise and recovery. Hardware and SDK availability confirmed during discovery.',
    kicker: 'White label · CLM',
    h1: 'Branded continuous lactate',
    h1Accent: 'monitoring experiences',
    intro:
      'Explore applications built around compatible Continuous Lactate Meters (CLM) for continuous lactate trends and validated performance, exercise or recovery use cases.',
    cta: { label: 'Discuss CLM development', href: enquiry('clm') },
    sections: WL_PAGE_SECTIONS(
      [
        { title: 'Performance teams', body: 'Lactate trends across sessions and training blocks.' },
        { title: 'Coaches and gyms', body: 'A branded view of effort and recovery for clients.' },
        { title: 'Sports science', body: 'Continuous lactate profiles collected for analysis.' },
      ],
      [
        ['Hardware and SDK availability', DISCUSS],
        ['Sampling and calibration', 'Set by the sensor; confirmed per device'],
        ['Units and sensor limitations', 'Confirmed per device'],
        ['Validation for your use case', DISCUSS],
        ['Intended use', 'Performance, exercise or recovery; not diagnostic'],
      ],
      'A CLM is a distinct device category from a glucose monitor or the Digital Lipid Meter. We make no diagnostic or clinical-suitability claim for lactate applications, and market availability depends on the device maker.',
    ),
    closing: {
      heading: 'Planning a lactate experience?',
      body: 'Tell us the sport, the users and the sensor you have in mind.',
      cta: { label: 'Discuss CLM development', href: enquiry('clm') },
    },
  },
  {
    path: '/white-label/metabolic-health',
    crumbs: [WL, { name: 'Metabolic platform', path: '/white-label/metabolic-health' }],
    title: 'White-Label Metabolic Health Platform | Meterbolic',
    description:
      'A branded experience bringing together supported biomarkers, lifestyle context, trend views and AI-assisted information.',
    kicker: 'White label · Metabolic platform',
    h1: 'Your own',
    h1Accent: 'metabolic health platform',
    intro:
      'Explore a branded experience bringing together supported biomarkers, lifestyle context, trend views and AI-assisted information.',
    cta: { label: 'Explore a branded platform', href: enquiry('metabolic-platform') },
    secondary: { label: 'See Meo, our own platform', href: '/personal-health' },
    sections: [
      {
        kind: 'cards',
        heading: 'What the platform brings together',
        cols: 3,
        items: [
          { title: 'Biomarkers', body: 'Supported readings from devices, lab reports and manual entry.' },
          { title: 'Lifestyle context', body: 'Food, activity, sleep and notes alongside the numbers.' },
          { title: 'Trends', body: 'Change over time against a person’s own baseline.' },
          { title: 'AI-assisted information', body: 'Plain-language explanations within stated limits.' },
          { title: 'Reports', body: 'Configurable report workflows with human review.' },
          { title: 'Practitioner view', body: 'Optional dashboards for the professionals involved.' },
        ],
      },
      {
        kind: 'rows',
        heading: 'What we document for each deployment',
        rows: [
          ['Metric methodology', 'How each approved metric is calculated'],
          ['Data provenance', 'Where each value came from'],
          ['Privacy', 'Data roles, consent and retention'],
          ['Report workflow', 'Who drafts, who reviews, who signs off'],
          ['Readiness', DISCUSS],
        ],
      },
      GOVERNANCE_NOTE,
    ],
    closing: {
      heading: 'Your audience, your brand, our platform.',
      body: 'Tell us who the platform is for and which measurements matter to them.',
      cta: { label: 'Explore a branded platform', href: enquiry('metabolic-platform') },
    },
  },
  {
    path: '/white-label/practitioner',
    crumbs: [WL, { name: 'Practitioner platform', path: '/white-label/practitioner' }],
    title: 'White-Label Practitioner Platform | Meterbolic',
    description:
      'A branded platform connecting patient onboarding, monitoring, practitioner review and reporting, starting from the Meo Care model.',
    kicker: 'White label · Practitioner platform',
    h1: 'A branded platform',
    h1Accent: 'for your practice',
    intro:
      'Connect patient onboarding, monitoring, practitioner review and reporting. We start from the Meo Care model and confirm configurability and production scope with you.',
    cta: { label: 'Request a practice consultation', href: enquiry('automation') },
    secondary: { label: 'See Meo Care', href: '/personal-health#meo-care' },
    sections: [
      {
        kind: 'cards',
        heading: 'Building on Meo Care',
        intro: 'These are the practice-facing features Meo Care describes today.',
        cols: 2,
        items: [
          { title: 'Patient onboarding flows', body: 'Branded sign-up and consent so patients enter from your practice.' },
          { title: 'Practitioner dashboard', body: 'Readings, trend lines and AI interpretations in one cohort view.' },
          { title: 'Branded reports', body: 'Progress reports issued under your clinic name with your sign-off.' },
          { title: 'Clinic procurement', body: 'Meters, strips and consumables for your patients.' },
        ],
      },
      {
        kind: 'rows',
        heading: 'What we confirm with you',
        rows: [
          ['Configurability', 'Which parts are settings and which are custom work'],
          ['Production scope', 'Sites, users, roles and volumes'],
          ['Workflow', 'How it fits the way your practice already runs'],
          ['Readiness', DISCUSS],
        ],
      },
      { kind: 'note', heading: 'Need more than a portal?', body: 'Clinical automation covers the full patient journey, from invitation to follow-up.', href: '/solutions/clinical-automation', cta: 'Explore clinical automation' },
    ],
    closing: {
      heading: 'Run it under your own name.',
      body: 'Tell us about your practice and the patients you want to bring in.',
      cta: { label: 'Request a practice consultation', href: enquiry('automation') },
    },
  },

  // ─── Industries ────────────────────────────────────────────────────
  {
    path: '/industries',
    crumbs: [{ name: 'Industries', path: '/industries' }],
    title: 'Who We Help | Meterbolic',
    description:
      'Meterbolic works with clinics and practitioners, health startups, device manufacturers, enterprises, and coaches and performance teams.',
    kicker: 'Industries',
    h1: 'Built for the',
    h1Accent: 'healthcare ecosystem',
    intro: 'Clear entry points for different buyers, with one team behind them.',
    cta: { label: 'Partner with us', href: enquiry('partnership') },
    sections: [
      {
        kind: 'cards',
        heading: 'Who we help',
        cols: 3,
        items: [
          { title: 'Clinicians, practitioners & clinics', body: 'Simplify registration, consent, data review and follow-up with Meo Care or custom workflow automation.', href: '/solutions/clinical-automation', cta: 'Explore practice solutions' },
          { title: 'HealthTech startups', body: 'From MVP through scale: product architecture, AI, integrations and engineering.', href: '/development', cta: 'Discuss your product' },
          { title: 'Medical device manufacturers', body: 'Companion apps, connectivity, device-data pipelines and a partner-branded experience.', href: '/solutions/connected-health', cta: 'Explore device integration' },
          { title: 'Hospitals & enterprises', body: 'Configurable platforms, integration, security review and deployment.', href: '/solutions/enterprise', cta: 'Talk to the enterprise team' },
          { title: 'Coaches, gyms & performance teams', body: 'Branded health and performance experiences, with CGM or CLM where appropriate.', href: '/white-label', cta: 'Explore white label' },
          { title: 'Pharma, insurers, employers & researchers', body: 'Programme workflows, approved analytics and data governance.', href: '/research', cta: 'Discuss a partnership' },
        ],
      },
      {
        kind: 'note',
        heading: 'Looking for Meo or at-home testing?',
        body: 'Individuals and existing customers: Meo AI, testing, coaching, pricing, the app and the shop are all still here.',
        href: '/personal-health',
        cta: 'Explore personal health',
      },
    ],
    closing: {
      heading: 'Not sure where you fit?',
      body: 'Tell us what you do and what you want to achieve, and we will point you to the right team.',
      cta: { label: 'Partner with us', href: enquiry('partnership') },
    },
  },
];

export function getB2BPage(path: string): B2BPageSpec {
  const p = B2B_PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`No B2B page spec for ${path}`);
  return p;
}
