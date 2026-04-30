import type {
  ConstructionFeature,
  NavItem,
  PriceTickerItem,
  ServiceCard,
  SocialLink,
  TimelineMilestone,
} from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Who we are", href: "/who-we-are" },
  { label: "What we do", href: "/what-we-do" },
  { label: "Contact us", href: "/contact-us" },
  { label: "Work with us", href: "/work-with-us" },
  { label: "Payment", href: "/payment" },
];

export const PRICE_TICKER: PriceTickerItem[] = [
  { label: "Industrial", price: "0.7936 USD/Nm3", delta: "3.20%", trend: "up" },
  { label: "Commercial", price: "0.9500 USD/Nm3", delta: "0%", trend: "flat" },
  { label: "Residential", price: "0.9500 USD/Nm3", delta: "0%", trend: "flat" },
];

export const PRICE_LOCATION = "Phnom Penh";
export const PRICE_PERIOD = "04-2026";

export const HERO_SUBTITLE = "Cambodian Natural Gas";
export const HERO_TITLE_LINES = [
  "TRUSTED",
  "NATURAL GAS SUPPLIER",
  "IN CAMBODIA",
];
export const HERO_CTA = "Explore More";

export const HERO_CARDS: ServiceCard[] = [
  { title: "Guaranteed Natural Gas Supply", image: "/assets/img/sections/home/4.jpg" },
  { title: "Free Consultation", image: "/assets/img/sections/home/free-consult.jpg" },
  { title: "Professional Design & Planning", image: "/assets/img/sections/home/design.jpg" },
  { title: "Routine Inspection & Maintenance", image: "/assets/img/sections/home/ma.jpg" },
];

export const ABOUT_PARAGRAPH =
  "Cambodian Natural Gas Corp., Ltd. (CNGC) was established in 2015 with the support of Cambodian government. Headquartered in Phnom Penh, CNGC is Cambodia’s one and only natural gas supplying and operating company, and commits to guaranteeing natural gas supply across Cambodia.";

export const PLANNING_KICKER = "CONTRIBUTE TO";
export const PLANNING_TITLE = "CONSTRUCTION PLANNING";
export const PLANNING_BODY =
  "CNGC has formulated a natural gas development plan for Cambodia in the next 30 years, which will be implemented in phases. With the completion of the LNG receiving terminal and natural gas transmission pipeline as the turning point, CNGC will use ISO container supply mode and pipeline supply mode to provide natural gas for industrial, commercial and residential users.";

export const PLANNING_OVERLINE = "MORE";
export const PLANNING_HIGHLIGHTS = ["SAFETY", "ENERGY EFFICIENCY"];

export const PLANNING_FEATURES: ConstructionFeature[] = [
  {
    title: "Natural Gas\nSupply",
    iconSrc: "/hand-waterdrop.0ab610c0ad986e40.svg",
    variant: "cyan",
  },
  {
    title: "Free\nConsultation",
    iconSrc: "/user-chat.30cbd8d21c15e6d7.svg",
    variant: "green",
  },
  {
    title: "Design &\nPlanning",
    iconSrc: "/design.3abacae2d689cce1.svg",
    variant: "blue",
  },
  {
    title: "Inspection &\nMaintenance",
    iconSrc: "/gear-setting.c865a496073de984.svg",
    variant: "navy",
  },
];

export const SERVICES_KICKER = "DRIVE INNOVATION WITH";
export const SERVICES_TITLE = "Our Services";
export const SERVICES_BODY =
  "Based on your business needs, we provide free consulting services and customized natural gas solutions, and help you achieve cost reduction and efficiency improvement in design, construction and maintenance, driving corporate innovation.";
export const SERVICES_CTA = "Learn more";

export const SERVICE_ITEMS = [
  { title: "Natural Gas Supply", image: "/assets/img/sections/home/1.jpg", href: "/what-we-do" },
  { title: "Free Consultation", image: "/assets/img/sections/home/free-consult.jpg", href: "/what-we-do" },
  { title: "Design & Planning", image: "/assets/img/sections/home/design.jpg", href: "/what-we-do" },
  { title: "Routine Inspection & Maintenance", image: "/assets/img/sections/home/ma.jpg", href: "/what-we-do" },
];

export const TIMELINE_KICKER = "Our";
export const TIMELINE_TITLE = "DEVELOPMENT";

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  { year: "2015", image: "/assets/img/sections/progress/2015.jpg" },
  { year: "2017", image: "/assets/img/sections/aboutus/license-of-lng-terminal-3.png" },
  { year: "2018", image: "/assets/img/sections/aboutus/license-of-transmission-pipeline-3.png" },
  { year: "2020", image: "/assets/img/sections/progress/2020.jpg" },
  { year: "2021", image: "/assets/img/sections/progress/2021.jpg" },
  { year: "2022", image: "/assets/img/sections/progress/2022.jpg" },
  { year: "2024", image: "/assets/img/sections/progress/2024.png" },
  { year: "2025", image: "/assets/img/sections/progress/2025.png" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Contact us", href: "/contact-us" },
  { label: "Brochure", href: "/brochure" },
  { label: "Our projects", href: "/project" },
];

export const FOOTER_SOCIALS: SocialLink[] = [
  { label: "Facebook", href: "https://web.facebook.com/cngckh", icon: "facebook" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/cngc-kh/", icon: "linkedin" },
  { label: "Telegram", href: "https://t.me/cngckh", icon: "telegram" },
  { label: "Line", href: "https://line.me/cngckh", icon: "line" },
  { label: "WeChat", href: "/wechat", icon: "wechat" },
  { label: "YouTube", href: "http://www.youtube.com/channel/UCZ0CXYVUHRW9OfGfMHNyzCA?sub_confirmation=1", icon: "youtube" },
  { label: "Map", href: "https://goo.gl/maps/ooPv3QxYJ2o2HXwv8", icon: "map" },
];

export const FOOTER_ADDRESS =
  "One Park Building NI, Floor 8, Street 113, Srah Chak, Daun Penh, Phnom Penh, Cambodia";
export const FOOTER_PHONE = "+855(0)23-232323";
export const FOOTER_PHONE_LINK = "tel:+855(0)23-232323";
export const FOOTER_EMAIL = "info@cngc-kh.com";
export const FOOTER_EMAIL_LINK = "mailto:info@cngc-kh.com";
export const FOOTER_COPYRIGHT = "© Copyright 2026 CNGC All Rights Reserved.";
export const FOOTER_CREDIT = "Site by : REDFOX";
