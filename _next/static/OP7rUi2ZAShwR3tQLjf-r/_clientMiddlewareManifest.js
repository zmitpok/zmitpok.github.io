self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!_next\\/|api\\/order-status(?:\\/|$)|api\\/article-views(?:\\/|$)|api\\/staff\\/(?:cache|report)(?:\\/|$)|promo-preview\\/state(?:\\/|$)).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/((?!_next/|api/order-status(?:/|$)|api/article-views(?:/|$)|api/staff/(?:cache|report)(?:/|$)|promo-preview/state(?:/|$)).*)"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/_next\\/image(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/_next/image"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()