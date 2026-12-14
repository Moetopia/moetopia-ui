import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatMoeCurrency } from '../src/currency.ts'

test('preserves exact negative decimals beyond number precision without rounding', () => {
  const value = formatMoeCurrency('-9007199254740993.01234567890123456789', 'TWD', 'en-US')
  assert.equal(value.valid, true)
  assert.match(value.text, /-TWD\s9,007,199,254,740,993\.01234567890123456789/)
})
test('uses locale grouping, decimal separator and currency precision without discarding supplied digits', () => {
  assert.match(formatMoeCurrency('1234.5678', 'EUR', 'de-DE').text, /1\.234,5678\sEUR/)
  assert.match(formatMoeCurrency('160', 'TWD', 'en-US').text, /160\.00/)
  assert.match(formatMoeCurrency('5000', 'JPY', 'en-US').text, /5,000$/)
  assert.match(formatMoeCurrency('1.25', 'JPY', 'en-US').text, /1\.25$/)
  assert.match(formatMoeCurrency('1234.50', 'CNY', 'en-US', false).text, /1234\.50$/)
})
test('unknown and invalid input never becomes zero; explicit zero and negative zero remain known', () => {
  for (const input of [null, undefined, '', '1e3', 'NaN', '1,000', ' 1 ', Infinity, NaN, Number.MAX_SAFE_INTEGER + 1]) assert.equal(formatMoeCurrency(input, 'CNY').valid, false)
  assert.equal(formatMoeCurrency(0, 'JPY').valid, true)
  assert.match(formatMoeCurrency('-0.01', 'USD', 'en-US').text, /-USD\s0\.01/)
  assert.match(formatMoeCurrency(-0, 'JPY', 'en-US').text, /-JPY\s0$/)
})
test('supports small finite numeric values and fails closed for invalid locale or code', () => {
  assert.match(formatMoeCurrency(1e-7, 'USD', 'en-US').text, /0\.0000001$/)
  assert.equal(formatMoeCurrency('1', '<img>').valid, false)
  assert.equal(formatMoeCurrency('1', 'USD', '!invalid').valid, false)
  assert.equal(formatMoeCurrency('1', 'usd').currency, 'USD')
})
test('localizes fractional digits while keeping exact integral grouping', () => {
  const value = formatMoeCurrency('1234.05', 'USD', 'ar-EG')
  assert.equal(value.valid, true)
  assert.match(value.text, /١٬٢٣٤٫٠٥/)
})
