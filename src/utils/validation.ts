/**
 * Validation utilities
 */

export function validateAmount(amount: number): boolean {
  return Number.isInteger(amount) && amount > 0
}

export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function validateDate(date: string): boolean {
  const d = new Date(date)
  return d instanceof Date && !isNaN(d.getTime())
}

export function validateDescription(description: string): boolean {
  return description.length > 0 && description.length <= 500
}

export function validateCategoryName(name: string): boolean {
  return name.length > 0 && name.length <= 100
}

export function validateColor(color: string): boolean {
  const hexColor = /^#[0-9A-F]{6}$/i
  return hexColor.test(color)
}

export function sanitizeInput(input: string): string {
  return input.trim().substring(0, 500)
}
