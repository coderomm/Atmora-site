/** Every guide, in the order they are listed. Each has its own file here. */
import snowOnMacDesktop from "./snow-on-mac-desktop";
import movingWallpaperMac from "./moving-wallpaper-mac";
import macWallpaperNotMoving from "./mac-wallpaper-not-moving";
import changeMacWallpaperAutomatically from "./change-mac-wallpaper-automatically";
import rainOnMacDesktop from "./rain-on-mac-desktop";
import cozyMacDesktop from "./cozy-mac-desktop";
import cherryBlossomMacDesktop from "./cherry-blossom-mac-desktop";
import christmasMacDesktop from "./christmas-mac-desktop";
import newYearFireworksMac from "./new-year-fireworks-mac";
import stopThingsMovingOnMac from "./stop-things-moving-on-mac";
import liveWallpaperVsDesktopEffects from "./live-wallpaper-vs-desktop-effects";
import bestSnowAppsForMac from "./best-snow-apps-for-mac";
import freeSnowAndWeatherAppsForMac from "./free-snow-and-weather-apps-for-mac";
import desktopPetsForMac from "./desktop-pets-for-mac";
import tumbleskyVsFestivitas from "./tumblesky-vs-festivitas";
import tumbleskyVsKoiart from "./tumblesky-vs-koiart";
import tumbleskyVsSnowy from "./tumblesky-vs-snowy";
import tumbleskyVsCozymac from "./tumblesky-vs-cozymac";
import tumbleskyVsWeatherling from "./tumblesky-vs-weatherling";
import tumbleskyVsWonderfall from "./tumblesky-vs-wonderfall";
import tumbleskyVsSnowhush from "./tumblesky-vs-snowhush";
import tumbleskyVsDreamymac from "./tumblesky-vs-dreamymac";
import tumbleskyVsLuma from "./tumblesky-vs-luma";
import tumbleskyVsGlimmer from "./tumblesky-vs-glimmer";
import tumbleskyVsDeskora from "./tumblesky-vs-deskora";
import tumbleskyVsFallette from "./tumblesky-vs-fallette";
import tumbleskyVsBrezy from "./tumblesky-vs-brezy";
import tumbleskyVsSnowwall from "./tumblesky-vs-snowwall";
import tumbleskyVsFlurry from "./tumblesky-vs-flurry";
import festivitasAlternatives from "./festivitas-alternatives";
import koiartAlternatives from "./koiart-alternatives";
import cozymacAlternatives from "./cozymac-alternatives";
import snowyAlternatives from "./snowy-alternatives";
import weatherlingAlternatives from "./weatherling-alternatives";
import type { Guide } from "@/lib/guide-kit";
export const GUIDES: Guide[] = [
  snowOnMacDesktop,
  movingWallpaperMac,
  macWallpaperNotMoving,
  changeMacWallpaperAutomatically,
  rainOnMacDesktop,
  cozyMacDesktop,
  cherryBlossomMacDesktop,
  christmasMacDesktop,
  newYearFireworksMac,
  stopThingsMovingOnMac,
  liveWallpaperVsDesktopEffects,
  bestSnowAppsForMac,
  freeSnowAndWeatherAppsForMac,
  desktopPetsForMac,
  tumbleskyVsFestivitas,
  tumbleskyVsKoiart,
  tumbleskyVsSnowy,
  tumbleskyVsCozymac,
  tumbleskyVsWeatherling,
  tumbleskyVsWonderfall,
  tumbleskyVsSnowhush,
  tumbleskyVsDreamymac,
  tumbleskyVsLuma,
  tumbleskyVsGlimmer,
  tumbleskyVsDeskora,
  tumbleskyVsFallette,
  tumbleskyVsBrezy,
  tumbleskyVsSnowwall,
  tumbleskyVsFlurry,
  festivitasAlternatives,
  koiartAlternatives,
  cozymacAlternatives,
  snowyAlternatives,
  weatherlingAlternatives,
];
export const guide = (slug: string) => GUIDES.find(g => g.slug === slug);
