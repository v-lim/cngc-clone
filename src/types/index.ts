export interface ServiceCard {
  title: string;
  image: string;
  href?: string;
}

export interface ConstructionFeature {
  title: string;
  iconSrc: string;
  variant: "cyan" | "green" | "blue" | "navy";
}

export interface TimelineMilestone {
  year: string;
  image: string;
  caption?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "facebook" | "linkedin" | "telegram" | "line" | "wechat" | "youtube" | "map";
}

export interface PriceTickerItem {
  label: "Industrial" | "Commercial" | "Residential";
  price: string;
  delta: string;
  trend?: "up" | "down" | "flat";
}
