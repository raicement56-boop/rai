// Where the pictures come from.
//
// They are served from this site's own public/images folder, in the same year/month
// folders they had on the old site (for example public/images/2022/02/carpark-1024x683.jpg).
// To copy them in once, see "Pictures" in README.md (npm run images).
const BASE = '/images';

const u = (path) => `${BASE}/${path}`;

export const images = {
  // Shared
  logo: u('2022/02/dIJsAitQ_400x400-removebg-preview-100x100.png'),
  icon: u('2022/01/cropped-cropped-dIJsAitQ_400x400-1-1-270x270.jpg'),

  // Home
  heroHome: u('2022/02/homeraiuse.png'),
  homeIntro: u('2022/02/carpark-1024x683.jpg'),
  factsBg: u('2022/02/20220206103622_IMG_2674-scaled.jpg'),
  deliveries: u('2022/02/Loaded-trucks-ready-to-leave.-scaled.jpg'),
  goingGreen: u('2022/01/WhatsApp-Image-2022-01-18-at-4.13.42-PM-1.jpeg'),
  ogHome: u('2022/02/carpark-scaled.jpg'),

  // About
  heroAbout: u('2022/02/trashed-1646810262-20220206103543_IMG_2673-scaled.jpg'),
  humanResource: u('2022/02/pexels-sora-shimazaki-5673502-1024x527.jpg'),

  // Products
  bagBlue: u('2022/04/IMG_20220413_091530.png'),
  bagRed: u('2022/04/IMG_20220413_091147.png'),
  bagOrange: u('2022/04/IMG_20220413_090710.png'),
  qualityLab: u('2022/02/Quality-control-and-assurance-scaled.jpg'),
  qualityPlant: u('2022/02/Ensuring-operations-in-the-plant-are-all-running-smoothly-scaled.jpg'),
  banner: u('2022/02/forced-save.png'),

  // Commercial
  heroCommercial: u('2022/04/qwasrr.jpg'),
  commercialPort: u('2022/03/Sokhna-1024x683-1.jpg'),
  commercialMasons: u('2022/03/pp-1024x680.jpg'),
  commercialBuilding: u('2022/03/Top-construction-companies-in-Kenya.jpg'),

  // Projects
  heroProjects: u('2022/02/pexels-rodolfo-quiros-22190241-scaled.jpg'),
  // This one lives in this project (public/images/articles), not on the old site.
  articlesBanner: '/images/articles/articles-banner.webp',
  projectPort: u('2022/03/kisumu-port.jpg'),
  projectDam: u('2022/03/WhatsApp-Image-2022-03-22-at-11.29.23-AM.jpeg'),
  projectUniversity: u('2022/03/WhatsApp-Image-2022-03-22-at-11.29.26-AM.jpeg'),
  projectBridge: u('2022/03/WhatsApp-Image-2022-03-22-at-11.29.14-AM.jpeg'),
  projectRoad: u('2022/02/WhatsApp-Image-2022-02-26-at-9.30.00-AM-1.jpeg'),
  projectHousing: u('2022/02/pexels-lucas-pezeta-4515180-scaled.jpg'),

  // Environment
  heroEnvironment: u('2022/02/20220206123141_IMG_2820-scaled.jpg'),
  treesA: u('2022/01/WhatsApp-Image-2022-01-18-at-4.13.40-PM-1-1024x768.jpeg'),
  treesB: u('2022/01/WhatsApp-Image-2022-01-18-at-4.13.40-PM-1-1-1024x768.jpeg'),
  treesC: u('2022/01/WhatsApp-Image-2022-01-18-at-4.13.41-PM-2-1-1024x768.jpeg'),
  treesD: u('2022/01/WhatsApp-Image-2022-01-18-at-4.13.42-PM-3-1024x768.jpeg'),
  nursery: u('2022/03/WhatsApp-Image-2022-03-22-at-11.29.04-AM1.jpeg'),
};
