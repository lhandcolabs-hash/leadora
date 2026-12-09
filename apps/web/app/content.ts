import {
  BadgeCheck,
  BriefcaseBusiness,
  ContactRound,
  FileDown,
  Globe2,
  ListFilter,
  Mail,
  Radar,
  ScanSearch,
  ShieldCheck,
  Workflow,
} from "lucide-react";

export const repository = "https://github.com/lhandcolabs-hash/leadora";
export const projectFile = (path: string) => `${repository}/blob/main/${path}`;

export const features = [
  {
    title: "Business discovery",
    icon: Radar,
    description:
      "Find businesses by market, location and category using permitted sources.",
  },
  {
    title: "Website opportunities",
    icon: Globe2,
    description:
      "Flag missing or difficult-to-verify websites for a closer look.",
  },
  {
    title: "Contact discovery",
    icon: ContactRound,
    description:
      "Find publicly listed business contact channels and keep the source attached.",
  },
  {
    title: "Lead verification",
    icon: BadgeCheck,
    description:
      "Review source, freshness and confidence before you act on a record.",
  },
  {
    title: "Website analysis",
    icon: ScanSearch,
    description:
      "Assess signals such as HTTPS, mobile readiness and contact-page availability.",
  },
  {
    title: "Intelligence scoring",
    icon: ListFilter,
    description:
      "Prioritize opportunities using explainable, configurable criteria.",
  },
  {
    title: "Outreach drafts",
    icon: Mail,
    description:
      "Prepare personalized outreach and follow-up drafts for manual review.",
  },
  {
    title: "CRM workspace",
    icon: BriefcaseBusiness,
    description:
      "Track lead stages, conversations and next steps in one place.",
  },
  {
    title: "Data export",
    icon: FileDown,
    description:
      "Take selected records or website reports with you in supported formats.",
  },
];

export const workflow = [
  { title: "Discover", icon: Radar, detail: "Find relevant businesses." },
  {
    title: "Verify",
    icon: ShieldCheck,
    detail: "Check sources and freshness.",
  },
  {
    title: "Analyze",
    icon: ScanSearch,
    detail: "Look for website and contact signals.",
  },
  {
    title: "Qualify",
    icon: ListFilter,
    detail: "Rank opportunities with evidence.",
  },
  { title: "Connect", icon: Mail, detail: "Prepare tailored outreach." },
  { title: "Manage", icon: Workflow, detail: "Track leads and follow-ups." },
];

export const questions = [
  {
    question: "Will LEADORA be free to use?",
    answer:
      "The plan is a free core with a self-hosted option. Hosted access and third-party data limits will depend on the final service and providers.",
  },
  {
    question: "Where will the data come from?",
    answer:
      "Potential sources include permitted open datasets and official business websites. Provider selection and coverage are still under review. Records are intended to carry their source and retrieval date.",
  },
  {
    question: "How will LEADORA handle privacy?",
    answer:
      "This site collects no leads and requires no account. It stores only your theme selection on your device when you choose one. Future lead and account handling will be documented before those features are available.",
  },
  {
    question: "How accurate will the leads be?",
    answer:
      "The planned checks help you assess freshness and provenance. A contact can change or become unreachable, so records and scores should be reviewed before outreach.",
  },
  {
    question: "Is LEADORA open source?",
    answer:
      "LEADORA is being developed toward a free, open-source core. Development is visible on GitHub. AGPL-3.0 is proposed and still requires owner confirmation.",
  },
  {
    question: "What can I use today?",
    answer:
      "You can explore this website, read the documentation and run the foundation locally. Discovery, qualification, outreach and the application workspace are planned.",
  },
];
