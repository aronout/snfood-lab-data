export interface SubNavItem {
  href: string;
  label: string;
}

export interface NavItem {
  href: string;
  label: string;
  icon: string;
  pathPrefix: string;
  subItems?: SubNavItem[];
}
