export const routes = {
  home: '/',
  search: '/Home/Search',
  gallery: '/Home/Gallery',
  galleryDetail: '/Home/GalleryDetail',
  help: '/Home/Help',
  helpHome: '/Home/HelpHome',
  helpSearch: '/Home/HelpSearch',
  helpGallery: '/Home/HelpGallery',
  helpFAQ: '/Home/HelpFAQ',
  indicatorList: (categoryId: number, page: number) => `/Home/IndicatorList/${categoryId}/${page}`,
  litCounter: '/Demo/LitCounter',
} as const;

export type RouteName = keyof typeof routes;