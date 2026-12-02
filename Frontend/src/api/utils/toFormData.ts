export function toFormData(values: Record<string, string | number>): FormData {
  const formData = new FormData()
  for (const [key, value] of Object.entries(values)) {
    formData.append(key, String(value))
  }
  return formData
}