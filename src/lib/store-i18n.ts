import { StoreConfig } from '@/types/store';

export type StoreLang = 'ko' | 'en';

export const STORE_LANG_STORAGE_KEY = 'gadeuk_lang_v1';

export interface StoreUiText {
  langGroupAria: string;
  login: string;
  signup: string;
  editInfo: string;
  logout: string;
  superAdminBtn: string;
  superAdminBadge: string;
  cart: string;
  bag: string;
  allCategory: string;
  searchPlaceholder: string;
  clearSearchAria: string;
  excludeSoldOut: string;
  productCount: (count: number) => string;
  sortRecommended: string;
  sortPriceAsc: string;
  sortDiscountDesc: string;
  noProductsTitle: string;
  noProductsDesc: string;
  resetFilters: string;
  heroMemberBenefits: string;
  addToCart: string;
  buyNow: string;
  soldOut: string;
  outOfStock: string;
  cartDrawerTitle: (count: number) => string;
  cartEmptyTitle: string;
  cartEmptyDesc: string;
  cartTotalLabel: string;
  cartCheckoutButton: (count: number) => string;
  floatingCartTitle: string;
  floatingCartDesc: string;
  formatPrice: (price: number) => string;
  footerCompanyLabel: string;
  footerCeoLabel: string;
  footerBizNoLabel: string;
  footerContactTitle: string;
  footerAdminLink: string;
  photoReviewWriteBtn: string;
  photoReviewSubmitted: string;
  photoReviewEmpty: string;
  boardWriteFreeBtn: string;
  boardWriteInquiryBtn: string;
  boardTabAll: (count: number) => string;
  boardTabFree: (count: number) => string;
  boardTabNotice: (count: number) => string;
  boardTabInquiry: (count: number) => string;
  boardEmpty: string;
}

export const STORE_UI_TEXT: Record<StoreLang, StoreUiText> = {
  ko: {
    langGroupAria: '언어 선택',
    login: '로그인',
    signup: '회원가입',
    editInfo: '정보수정',
    logout: '로그아웃',
    superAdminBtn: '최고 관리자실',
    superAdminBadge: '최고 관리자',
    cart: '장바구니',
    bag: 'BAG',
    allCategory: '전체',
    searchPlaceholder: '상품명, 설명, 키워드 검색...',
    clearSearchAria: '검색어 지우기',
    excludeSoldOut: '품절 제외',
    productCount: (count) => `${count}개 상품`,
    sortRecommended: '추천순',
    sortPriceAsc: '낮은가격순',
    sortDiscountDesc: '할인율순',
    noProductsTitle: '검색 · 필터 조건에 맞는 상품이 없습니다.',
    noProductsDesc: '다른 검색어를 입력하시거나 필터를 초기화해 전체 상품을 둘러보세요.',
    resetFilters: '전체 상품 다시 보기',
    heroMemberBenefits: '프라이빗 단골 혜택 받기',
    addToCart: '담기',
    buyNow: '구매하기',
    soldOut: '품절',
    outOfStock: '일시품절',
    cartDrawerTitle: (count) => `장바구니 (${count})`,
    cartEmptyTitle: '장바구니가 비어 있습니다.',
    cartEmptyDesc: '마음에 드는 상품을 담아 한 번에 주문해 보세요!',
    cartTotalLabel: '총 결제 예정 금액',
    cartCheckoutButton: (count) => `총 ${count}개 상품 한 번에 주문하기 →`,
    floatingCartTitle: '장바구니에 상품이 담겨 있어요',
    floatingCartDesc: '눌러서 바로 결제 & 포인트·쿠폰 적용',
    formatPrice: (price) => `${price.toLocaleString()}원`,
    footerCompanyLabel: '상호명',
    footerCeoLabel: '대표자',
    footerBizNoLabel: '사업자등록번호',
    footerContactTitle: '고객센터 / 주문문의',
    footerAdminLink: '스토어 관리',
    photoReviewWriteBtn: '포토 후기 올리기',
    photoReviewSubmitted: '소중한 포토 리뷰가 등록되었습니다!',
    photoReviewEmpty: '아직 등록된 포토 리뷰가 없습니다. 첫 번째 포토 후기의 주인공이 되어보세요!',
    boardWriteFreeBtn: '단골 자유글 쓰기',
    boardWriteInquiryBtn: '1:1 문의하기',
    boardTabAll: (count) => `전체 (${count})`,
    boardTabFree: (count) => `🗣️ 단골 자유게시판 (${count})`,
    boardTabNotice: (count) => `📢 매장 공지사항 (${count})`,
    boardTabInquiry: (count) => `💬 1:1 고객 문의 (${count})`,
    boardEmpty: '등록된 게시글이 없습니다. 첫 번째 글을 남겨 단골분들과 소통해 보세요!',
  },
  en: {
    langGroupAria: 'Language selection',
    login: 'Log In',
    signup: 'Sign Up',
    editInfo: 'Account',
    logout: 'Log Out',
    superAdminBtn: 'Super Admin',
    superAdminBadge: 'Super Admin',
    cart: 'Cart',
    bag: 'BAG',
    allCategory: 'All',
    searchPlaceholder: 'Search menu, description, keywords...',
    clearSearchAria: 'Clear search',
    excludeSoldOut: 'In Stock Only',
    productCount: (count) => `${count} ${count === 1 ? 'item' : 'items'}`,
    sortRecommended: 'Recommended',
    sortPriceAsc: 'Price: Low to High',
    sortDiscountDesc: 'Highest Discount',
    noProductsTitle: 'No items match your search or filter.',
    noProductsDesc: 'Try a different keyword or reset filters to browse all offerings.',
    resetFilters: 'View All Items',
    heroMemberBenefits: 'Join Member Benefits',
    addToCart: 'Add',
    buyNow: 'Order',
    soldOut: 'Sold Out',
    outOfStock: 'Out of Stock',
    cartDrawerTitle: (count) => `Cart (${count})`,
    cartEmptyTitle: 'Your cart is empty.',
    cartEmptyDesc: 'Add your favorite items and order them all at once!',
    cartTotalLabel: 'Estimated Total',
    cartCheckoutButton: (count) => `Checkout ${count} ${count === 1 ? 'item' : 'items'} →`,
    floatingCartTitle: 'Items are waiting in your cart',
    floatingCartDesc: 'Tap to checkout & apply points or coupons',
    formatPrice: (price) => `₩${price.toLocaleString()}`,
    footerCompanyLabel: 'Company',
    footerCeoLabel: 'CEO',
    footerBizNoLabel: 'Business Reg.',
    footerContactTitle: 'Customer Care / Orders',
    footerAdminLink: 'Store Admin',
    photoReviewWriteBtn: 'Write a Photo Review',
    photoReviewSubmitted: 'Thank you! Your photo review has been posted.',
    photoReviewEmpty: 'No photo reviews yet. Be the first to share your table!',
    boardWriteFreeBtn: 'Write Post',
    boardWriteInquiryBtn: '1:1 Inquiry',
    boardTabAll: (count) => `All (${count})`,
    boardTabFree: (count) => `🗣️ Community (${count})`,
    boardTabNotice: (count) => `📢 Notices (${count})`,
    boardTabInquiry: (count) => `💬 1:1 Inquiries (${count})`,
    boardEmpty: 'No posts yet. Start a conversation with our community!',
  },
};

const EN_PRODUCTS: Record<
  string,
  {
    badge: string;
    categoryTag: string;
    name: string;
    summary: string;
    description: string;
  }
> = {
  'prod-gd1': {
    badge: 'Self Lunchbox',
    categoryTag: 'Self Lunchbox',
    name: 'Daily Self Lunchbox Pass (5 Meals)',
    summary: 'The joy of choosing and filling your own · Fresh seasonal Korean banchan daily',
    description:
      'Choose and fill your favorite seasonal dishes according to your own taste rather than a fixed menu.',
  },
  'prod-gd2': {
    badge: 'Order Lunchbox',
    categoryTag: 'Order Lunchbox',
    name: 'Gadeuk Dream Home-Style Artisan Lunchbox (1 Person)',
    summary: 'Honest ingredients, crafted with care like a daily home-cooked meal',
    description:
      'Prepared with domestic ingredients and natural seasoning without relying on artificial enhancers, carefully packed for each guest.',
  },
  'prod-gd3': {
    badge: 'Corporate & Events',
    categoryTag: 'Order Lunchbox',
    name: 'Premium Group Order Lunchbox & Catering (10 Guests)',
    summary: 'Generous, refined custom Korean lunchboxes for meetings, seminars & events',
    description:
      'A balanced premium Korean meal set featuring main dishes, seasonal namul, and soup for corporate teams and gatherings.',
  },
  'prod-gd4': {
    badge: 'Farm & Wellness',
    categoryTag: 'Farm & Wellness',
    name: 'Local Farm Seasonal Banchan & Wellness Table Set',
    summary: 'Inspired by ancestral gardens — honoring the natural flavor of seasonal produce',
    description:
      'A comforting home-style banchan set crafted with fresh produce from Korean partner farms for everyday wellness.',
  },
};

const EN_USP_ITEMS = [
  {
    title: '① Freedom of Choice',
    desc: 'I choose what I eat. Rather than following a fixed menu, we respect each guest’s taste and preferences.',
  },
  {
    title: '② Home-Cooked Sincerity',
    desc: 'Prepared with the heart of cooking for family. We pursue familiar, comforting flavors over flashiness.',
  },
  {
    title: '③ Natural Wholesomeness',
    desc: 'We cherish local partner farms and honest ingredients, bringing out the natural flavor of every dish.',
  },
  {
    title: '④ Daily Dedication',
    desc: 'We prepare fresh banchan and diverse dishes every single day, never cutting corners on a single meal.',
  },
  {
    title: '⑤ Generous Sharing',
    desc: 'We bring satisfaction through abundant warmth and cultivate a richer dining culture with every guest.',
  },
];

const EN_REVIEWS: Record<string, { author: string; tag: string; content: string }> = {
  'rev-gd1': {
    author: 'Kim*su · Office Worker',
    tag: 'Self Lunchbox',
    content:
      'Lunchtime is genuinely fun now that I can choose the exact banchan I crave instead of a fixed set. It is lightly seasoned and comfortable to enjoy every day.',
  },
  'rev-gd2': {
    author: 'Lee*yeon · Coordinator',
    tag: 'Group Order Lunchbox',
    content:
      'We ordered these for a seminar and everyone loved how generous and refined the boxes were. You could truly feel the care packed for each guest.',
  },
  'rev-gd3': {
    author: 'Park*hee · Regular',
    tag: 'Farm & Wellness',
    content:
      'The natural taste of the ingredients shines through without heavy artificial seasoning—just like a warm homemade table. The generous portions made it even better.',
  },
};

const EN_PHOTO_REVIEWS: Record<string, { author: string; productName: string; content: string }> = {
  'prgd-1': {
    author: 'Kim*su · Office Worker',
    productName: 'Daily Self Lunchbox Pass (5 Meals)',
    content:
      'Picking seasonal namul and side dishes to match my mood makes every meal feel just right.',
  },
  'prgd-2': {
    author: 'Jung*jin · Regular',
    productName: 'Gadeuk Dream Home-Style Artisan Lunchbox (1 Person)',
    content: 'Even on busy days, it feels reassuring to enjoy a warm, hearty home-style meal.',
  },
  'prgd-3': {
    author: 'Choi*min · Guest',
    productName: 'Local Farm Seasonal Banchan & Wellness Table Set',
    content:
      'The natural flavors really come through, mild enough for our entire family to enjoy comfortably.',
  },
  'prgd-4': {
    author: 'Lee*yeon · Coordinator',
    productName: 'Premium Group Order Lunchbox & Catering (10 Guests)',
    content: 'Clean, generous, and thoughtfully packed—it was a big hit at our corporate meeting.',
  },
};

const EN_FAQS: Record<string, { question: string; answer: string }> = {
  'faq-gd1': {
    question: 'How are Self Lunchboxes and Order Lunchboxes different?',
    answer:
      'Self Lunchboxes let you freely choose and fill your own side dishes and portions in-store, while Order Lunchboxes are custom-crafted and carefully packed for individuals, corporate teams, and group events.',
  },
  'faq-gd2': {
    question: 'Can corporate and event group lunchboxes be customized?',
    answer:
      'Yes! We flexibly tailor premium Korean lunchboxes and catering to your headcount, budget, menu preferences, and event theme. Reach out anytime through our 1:1 Inquiry board or Customer Care.',
  },
  'faq-gd3': {
    question: 'What principles guide the food at Gadeuk Dream?',
    answer:
      'We cherish local partner farms and honest ingredients, avoiding reliance on artificial enhancers so the natural flavors of wholesome home-cooked meals shine every day.',
  },
};

export function getLocalizedStoreConfig(config: StoreConfig, lang: StoreLang): StoreConfig {
  if (lang === 'ko') {
    return config;
  }

  const companyName =
    config.company.companyName === '가득드림 (GADEUK DREAM)'
      ? 'GADEUK DREAM'
      : config.company.companyName;

  const ceoName =
    config.company.ceoName === '대표자명 입력' ? 'CEO Name' : config.company.ceoName;

  const address =
    config.company.address === '매장 주소를 관리자실(/admin01)에서 입력해 주세요'
      ? 'Please enter the store address in Admin (/admin01)'
      : config.company.address;

  const hours =
    config.company.hours === '운영 시간을 관리자실(/admin01)에서 입력해 주세요'
      ? 'Please enter operating hours in Admin (/admin01)'
      : config.company.hours;

  return {
    ...config,
    brand: {
      ...config.brand,
      name: config.brand.name === '가득드림' ? 'GADEUK DREAM' : config.brand.name,
      slogan: 'Fill it full. Korea fills your meal.',
      category: 'Korean Dining Culture Brand',
      heroBadge: 'GADEUK DREAM · KOREAN DINING CULTURE',
      heroTitle: 'Fill It Full.\nKorea Fills Your Meal.',
      heroSubtitle:
        'I choose what I eat.\nFreedom of choice, warmth of home-cooked meals, and everyday wellness.\nCrafted daily with honest local ingredients.',
      ctaText: 'Explore Lunchboxes & Menu',
      productSectionBadge: 'SELF & ORDER LUNCHBOX',
      productSectionTitle: 'From Your Choice of a Meal, to a Table Shared Together',
      productSectionSubtitle:
        'From build-your-own Self Lunchboxes to bespoke Order Lunchboxes crafted with care. (Sample lineup)',
      navLabels: {
        products: 'Menu',
        usp: 'Philosophy',
        about: 'Our Story',
        photoReviews: 'Reviews',
        community: 'Lounge',
      },
    },
    products: config.products.map((product) => {
      const localized = EN_PRODUCTS[product.id];
      return localized ? { ...product, ...localized } : product;
    }),
    sections: {
      ...config.sections,
      usp: {
        ...config.sections.usp,
        title: '5 Core Values of Gadeuk Dream',
        subtitle:
          'More than a restaurant that simply fills you up—we are a dining culture brand built on freedom of choice, home-cooked sincerity, and everyday wellness.',
        items: config.sections.usp.items.map((item, idx) => {
          const localized = EN_USP_ITEMS[idx];
          return localized ? { ...item, ...localized } : item;
        }),
      },
      about: {
        ...config.sections.about,
        badge: 'BRAND STORY',
        title: 'Gadeuk Dream,\nBringing Korea into Every Meal',
        description:
          'Every day, we wonder what to eat.\nEven in the middle of busy days, we long for a proper meal—a warm table shared with family at home. Gadeuk Dream began with that very longing.\n\n"I choose what I eat."\nA dining culture where guests pick food according to their own taste and fill their plate as they wish—that is the new way of dining Gadeuk Dream has built.\n\nOur food aspires to the spirit of home-cooked meals rooted in ancestral kitchen gardens. We cherish honest ingredients, honor their natural flavors, and prepare every dish with care each day. Rather than flashy dishes for rare occasions, we value comforting meals that protect everyday health.\n\nWe pack the heart of our local farms, the warmth of a mother’s touch, and the affection and culture of the Korean table.\nFill it full. Korea fills your meal. Today too, Gadeuk Dream crafts the value of every single meal with sincerity.',
        stats: [
          { label: 'Brand Heritage', value: '13+ Yrs' },
          { label: 'Core Values', value: '5 Values' },
          { label: 'Dining Pillars', value: 'Self · Order' },
        ],
      },
      reviews: {
        ...config.sections.reviews,
        title: 'Warm Stories Shared Around Our Table',
        subtitle:
          'Heartfelt feedback from individual guests, office workers, and corporate groups. (Sample reviews)',
        items: config.sections.reviews.items.map((rev) => {
          const localized = EN_REVIEWS[rev.id];
          return localized ? { ...rev, ...localized } : rev;
        }),
      },
      photoReviews: config.sections.photoReviews
        ? {
            ...config.sections.photoReviews,
            title: 'Photo Reviews from Shared Tables',
            subtitle:
              'Healthy moments filled with Gadeuk Dream Self & Order Lunchboxes. (Sample images)',
            items: config.sections.photoReviews.items.map((item) => {
              const localized = EN_PHOTO_REVIEWS[item.id];
              return localized ? { ...item, ...localized } : item;
            }),
          }
        : undefined,
      community: config.sections.community
        ? {
            ...config.sections.community,
            title: 'Gadeuk Dream Lounge · Group Inquiries',
            subtitle:
              'Share daily menu updates, healthy dining stories, or reach out for corporate and group lunchbox orders.',
          }
        : undefined,
      faq: {
        ...config.sections.faq,
        title: 'Frequently Asked Questions (FAQ)',
        items: config.sections.faq.items.map((faq) => {
          const localized = EN_FAQS[faq.id];
          return localized ? { ...faq, ...localized } : faq;
        }),
      },
    },
    company: {
      ...config.company,
      companyName,
      ceoName,
      address,
      hours,
    },
  };
}
