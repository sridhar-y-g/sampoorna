import {
  CloudSun,
  HandCoins,
  HeartPulse,
  LayoutDashboard,
  LineChart,
  ScrollText,
} from 'lucide-react';

export const NAV_LINKS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/market-price', label: 'Market Prices', icon: LineChart },
  { href: '/weather-advisory', label: 'Weather Advisory', icon: CloudSun },
  { href: '/schemes', label: 'Govt. Schemes', icon: ScrollText },
  { href: '/crop-diagnosis', label: 'Crop Diagnosis', icon: HeartPulse },
  { href: '/subsidy-finder', label: 'Subsidy Finder', icon: HandCoins },
];

export const CROPS = ['Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Maize', 'Soybean', 'Tomato', 'Potato'];
export const FARMING_STAGES = ['Planting', 'Growing', 'Flowering', 'Harvesting'];
