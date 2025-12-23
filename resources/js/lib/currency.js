export function formatCurrency(value, locale = 'es-AR', currency = 'ARS') {
    return Number(value).toLocaleString(locale, {
        style: 'currency',
        currency: currency,
    });
}
