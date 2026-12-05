/* Form validation rules with Slovak error messages. Empty string = valid. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const validateEmail = (value: string) => {
  if (!value.trim()) return 'Zadaj email.'
  if (!EMAIL_RE.test(value.trim())) return 'Zadaj email v tvare meno@domena.sk.'
  return ''
}

export const validateLoginPassword = (value: string) => (value ? '' : 'Zadaj heslo.')

export const validateNewPassword = (value: string) => {
  if (!value) return 'Zadaj heslo.'
  if (value.length < 8) return 'Heslo musí mať aspoň 8 znakov.'
  return ''
}

export const validateName = (value: string) => {
  if (!value.trim()) return 'Zadaj meno a priezvisko.'
  if (value.trim().split(/\s+/).length < 2) return 'Zadaj meno aj priezvisko.'
  return ''
}

export const validatePhone = (value: string) => {
  if (!value.trim()) return 'Zadaj telefónne číslo.'
  const digits = value.replace(/\D/g, '')
  if (!/^\+?[\d\s]+$/.test(value.trim()) || digits.length < 9 || digits.length > 12) {
    return 'Zadaj telefónne číslo v tvare +421 905 123 456.'
  }
  return ''
}

/** Returns the keys of fields that have an error, in form order */
export const invalidFields = <T extends Record<string, string>>(errors: T) =>
  (Object.keys(errors) as Array<keyof T>).filter((key) => errors[key])
