import {
  BrainCircuit,
  ClipboardCheck,
  Cog,
  DraftingCompass,
  Factory,
  FileText,
  Gauge,
  HeartPulse,
  Mountain,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  title: string;
  icon: LucideIcon;
  short: string;
  description: string;
}

export const services: Service[] = [
  {
    title: "Design & Engineering",
    icon: DraftingCompass,
    short:
      "Innovative, cost-effective and sustainable products engineered by subject matter experts.",
    description:
      "Our subject matter experts utilize cutting-edge tools and technology to create innovative, cost-effective, and sustainable products and services.",
  },
  {
    title: "Manufacturing Engineering",
    icon: Factory,
    short:
      "Tailored manufacturing solutions aligned with Industry 4.0 — from innovation to faster time-to-market.",
    description:
      "Our team's proficiency and insights lead to tailored manufacturing solutions, driving product innovation, cost reductions, quality enhancements, supply-chain efficiencies, and faster time-to-market in alignment with Industry 4.0.",
  },
  {
    title: "System Engineering",
    icon: BrainCircuit,
    short:
      "Model-centric systems engineering that integrates advanced architecture end to end.",
    description:
      "We utilize model-centric systems engineering to integrate advanced system architecture and deter fragmented methodologies across a broad spectrum of areas.",
  },
  {
    title: "Software Engineering",
    icon: Cog,
    short:
      "Embedded and application software across real-time and non-real-time operating systems.",
    description:
      "We leverage embedded and application programming with languages such as C, C++, and Java across real-time and non-real-time operating systems. We develop embedded software, automate test procedures, and use data insights to enhance coding and testing efficiency.",
  },
  {
    title: "Product Testing",
    icon: ClipboardCheck,
    short:
      "Automated, large-scale testing and comprehensive security evaluations for complex solutions.",
    description:
      "We assess and validate complex solutions and offerings, including automated and large-scale testing facilities and comprehensive security evaluations in an evolving unified landscape.",
  },
  {
    title: "Technical Publication",
    icon: FileText,
    short:
      "Modern, standards-compliant documentation — illustrations, authoring, conversion and learning solutions.",
    description:
      "We efficiently modernize legacy publications to industry standards. Our services include technical illustrations, authoring, data validation, conversion, and learning-solutions production, supporting industry-wide documentation standards.",
  },
];

export interface Industry {
  title: string;
  icon: LucideIcon;
  blurb: string;
}

export const industries: Industry[] = [
  {
    title: "Industrial Automation",
    icon: Cog,
    blurb:
      "We engineer control systems, machine interfaces and automated production lines that raise throughput and reliability — covering the full automation stack from PLC logic to HMI software and validation.",
  },
  {
    title: "Semiconductor Technology",
    icon: Zap,
    blurb:
      "We support precision equipment engineering with high-accuracy design, sensing and motion-control expertise, helping semiconductor manufacturers keep pace with shrinking tolerances and rising throughput.",
  },
  {
    title: "Custom Machines",
    icon: Gauge,
    blurb:
      "From concept to commissioning, we design and build purpose-built machines for specialized production needs, integrating mechanical, electrical and software disciplines under one roof.",
  },
  {
    title: "Life Sciences",
    icon: HeartPulse,
    blurb:
      "We deliver engineering for laboratory and medical equipment where precision, hygiene and documentation matter — validation-ready designs and rigorous testing keep regulated products compliant.",
  },
  {
    title: "Energy Sector",
    icon: Zap,
    blurb:
      "We engineer reliable power, automation and monitoring solutions for conventional and renewable energy operations, focused on safety, uptime and measurable efficiency gains.",
  },
  {
    title: "Heavy Engineering",
    icon: Mountain,
    blurb:
      "We bring structural, mechanical and systems depth to large-scale machinery and material-handling equipment — ruggedized designs and thorough testing keep heavy assets dependable in demanding environments.",
  },
];

export interface Opening {
  title: string;
  description: string;
  active: boolean;
}

export const openings: Opening[] = [
  {
    title: "Product Testing Engineer",
    description:
      "We are continuously hiring Product Testing Engineers to join our team. You will assess and validate complex solutions and offerings, including automated and large-scale testing facilities and comprehensive security evaluations.",
    active: true,
  },
  {
    title: "Design Engineer",
    description: "Opening details coming soon.",
    active: false,
  },
  {
    title: "Manufacturing Engineer",
    description: "Opening details coming soon.",
    active: false,
  },
  {
    title: "System Engineer",
    description: "Opening details coming soon.",
    active: false,
  },
  {
    title: "Software Engineer",
    description: "Opening details coming soon.",
    active: false,
  },
  {
    title: "Technical Publication Engineer",
    description: "Opening details coming soon.",
    active: false,
  },
];

export const company = {
  name: "SiSoC Engineering Solutions LLP",
  shortName: "SiSoC Engineering",
  tagline: "Intricacy Stimulates Our Passion, Partnership Fuels Our Progress",
  email: "info@sisocengg.com",
  phones: ["+91-9566071726"],
  address:
    "Sisoc Engineering Solutions (SES) LLP, 3rd Floor, Hub iTroSys, MFAR Silverline Tech Park, #180, JFW Road, EPIP, Whitefield, Bangalore - 560 066",
};

export const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/industries", label: "Industries We Serve" },
  { to: "/about", label: "About SiSoC" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;
