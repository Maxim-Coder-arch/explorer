const BYTE_UNITS = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ']

export function formatBytes(bytes: number): string {
  if (bytes <= 0) {
    return '0 Б'
  }

  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), BYTE_UNITS.length - 1)
  const value = bytes / Math.pow(1024, unitIndex)
  const fractionDigits = unitIndex === 0 || value >= 10 ? 0 : 1

  return `${value.toFixed(fractionDigits)} ${BYTE_UNITS[unitIndex]}`
}

const DATE_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})

export function formatDate(timestamp: number): string {
  if (!Number.isFinite(timestamp) || timestamp <= 0) {
    return '—'
  }

  return DATE_FORMATTER.format(new Date(timestamp))
}

export function pluralize(count: number, forms: [string, string, string]): string {
  const lastTwoDigits = count % 100
  const lastDigit = count % 10

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return forms[2]
  }

  if (lastDigit === 1) {
    return forms[0]
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return forms[1]
  }

  return forms[2]
}

export function formatCount(count: number, forms: [string, string, string]): string {
  return `${count} ${pluralize(count, forms)}`
}
