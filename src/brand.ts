/** Store identity. Change the name here and every page, code and key follows. */
export const BRAND = 'Euodia'
export const BRAND_KEY = BRAND.toLowerCase()
export const BRAND_EMAIL = `hello@${BRAND_KEY}.shop`
/** Newsletter welcome code; also listed in DISCOUNT_CODES. */
export const WELCOME_CODE = `${BRAND.toUpperCase()}10`
export const ORDER_PREFIX = BRAND.slice(0, 2).toUpperCase() + '-'
