export const brands = [
  { slug: "camozzi", name: "CAMOZZI", src: "/brands/header-lg-camozzi-automation.svg" },
  { slug: "festo", name: "FESTO", src: "/brands/festo.png" },
  { slug: "asco", name: "ASCO", src: "/brands/asco.png" },
  { slug: "acl", name: "ACL", src: "/brands/acl.png" },
  { slug: "xcpc", name: "XCPC", src: "/brands/xcpc.png" },
  { slug: "fito", name: "FITO", src: "/brands/fito.png" },
  { slug: "shako", name: "SHAKO", src: "/brands/shako.png" },
  { slug: "tork", name: "TORK", src: "/brands/tork.png" },
  { slug: "smc", name: "SMC", src: "/brands/smc.png" },
  { slug: "mac", name: "MAC", src: "/brands/mac.png" },
] as const;

export type BrandSlug = (typeof brands)[number]["slug"];
