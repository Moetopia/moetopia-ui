export interface MoeCurrencyFormat { valid: boolean; currency: string; text: string }

function decimalText(amount: string | number | null | undefined): string | undefined {
  if (typeof amount === 'string') return /^[+-]?\d+(?:\.\d+)?$/.test(amount) ? amount : undefined
  if (typeof amount !== 'number' || !Number.isFinite(amount) || Math.abs(amount) > Number.MAX_SAFE_INTEGER) return undefined
  if (Object.is(amount, -0)) return '-0'
  const [coefficient, exponentText] = String(amount).toLowerCase().split('e')
  if (exponentText === undefined) return coefficient
  const negative = coefficient!.startsWith('-')
  const [whole, fraction = ''] = coefficient!.replace(/^-/, '').split('.')
  const digits = whole + fraction
  const position = whole!.length + Number(exponentText)
  const expanded = position <= 0 ? `0.${'0'.repeat(-position)}${digits}` : position >= digits.length ? digits + '0'.repeat(position - digits.length) : `${digits.slice(0, position)}.${digits.slice(position)}`
  return `${negative ? '-' : ''}${expanded}`
}

export function formatMoeCurrency(amount: string | number | null | undefined, currency: string, locale = 'zh-CN', useGrouping = true): MoeCurrencyFormat {
  const code = currency.toUpperCase()
  const invalid: MoeCurrencyFormat = { valid: false, currency: /^[A-Z]{3}$/.test(code) ? code : '', text: '' }
  const decimal = decimalText(amount)
  if (!decimal || !invalid.currency) return invalid
  try {
    const standard = new Intl.NumberFormat(locale, { style: 'currency', currency: code, currencyDisplay: 'code' })
    const formatter = new Intl.NumberFormat(locale, { style: 'currency', currency: code, currencyDisplay: 'code', useGrouping, minimumFractionDigits: 0, maximumFractionDigits: 0 })
    const negative = decimal.startsWith('-')
    const [whole, rawFraction = ''] = decimal.replace(/^[+-]/, '').split('.')
    const integral = BigInt(whole!) * (negative ? -1n : 1n)
    const parts = formatter.formatToParts(negative && integral === 0n ? -0 : integral)
    const fraction = rawFraction.padEnd(standard.resolvedOptions().minimumFractionDigits ?? 0, '0')
    if (fraction) {
      const digitFormatter = new Intl.NumberFormat(locale, { useGrouping: false })
      const digits = Array.from({ length: 10 }, (_, value) => digitFormatter.format(value))
      const separator = new Intl.NumberFormat(locale).formatToParts(1.1).find(part => part.type === 'decimal')?.value ?? '.'
      let lastInteger = parts.length - 1
      while (lastInteger >= 0 && parts[lastInteger]!.type !== 'integer') lastInteger--
      parts.splice(lastInteger + 1, 0, { type: 'decimal', value: separator }, { type: 'fraction', value: fraction.replace(/\d/g, digit => digits[Number(digit)]!) })
    }
    return { valid: true, currency: code, text: parts.map(part => part.value).join('') }
  } catch {
    return invalid
  }
}
