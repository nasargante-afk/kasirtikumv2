export const APP_CONFIG = {
  brand: {
    name: "Titik Kumpul Coffee",
    shortName: "Tikum",
    handle: "@tikum.pangkep",
    tagline: "Digital Loyalty & POS",
    outletId: "tikum-main",
    payrollRulesId: "tikum01",
    portalUrl: "https://nasargante-afk.github.io/loyaltycard.tikum/index.html"
  },
  theme: {
    surface: "#FDFADF",
    dark: "#3D2B22",
    primary: "#5C4033"
  },
  loyalty: {
    defaultMaxStamps: 10,
    minStampAmount: 15000
  },
  auth: {
    sessionKey: "tikum_pos_session_v1",
    sessionTtlMs: 24 * 60 * 60 * 1000,
    cashierPin: "1234",
    ownerPin: "9999"
  }
};
