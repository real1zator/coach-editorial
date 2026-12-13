export const formatPrice = (n: number, locale: string) =>
  `${new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-GB").format(n).replace(/[\u202f\u00a0,]/g, " ")} ₽`;
