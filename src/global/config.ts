// config.ts

const isDebug = process.env.NEXT_PUBLIC_DEBUG === "true";

const CONFIG = {
  DEBUG: isDebug,

  SECRET_KEY: process.env.NEXT_PUBLIC_SECRET_KEY,

  DOMAINS: {
    FRONTEND: process.env.NEXT_PUBLIC_FRONTEND_URL || "https://noenvfile.com",
    BACKEND: process.env.NEXT_PUBLIC_BACKEND_URL || "https://noenvfile.com",
  },

  AUTH: {
    DEFAULT_LOGIN_REDIRECT: "/home",
    DEFAULT_LOGOUT_REDIRECT: "/auth/login",
  },

  SCREEN_SIZES: {
    mobile: 768,
    tablet: 1024,
    laptop: 1440,
    desktop: 10000,
  },
};

export default CONFIG;
