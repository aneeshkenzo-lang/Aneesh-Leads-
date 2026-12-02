export type DemoRouteKey = 'clinic' | 'fitness' | 'restaurant' | 'business' | 'ecommerce';

export type ActiveRoute = 'home' | `demo-${DemoRouteKey}`;

export interface DemoProjectSpec {
  key: DemoRouteKey;
  route: ActiveRoute;
  category: string;
  title: string;
  tagline: string;
  domainLabel: string;
  thumbnail: string;
  pagesCount: number;
  pageNames: string[];
  includedInOffer: boolean;
  highlights: string[];
}
