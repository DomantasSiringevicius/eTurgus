export async function readError(response: Response): Promise<string> {
  const text = await response.text()

  if (!text) {
    if (response.status === 401) return 'Reikia prisijungti.'
    if (response.status === 403) return 'Neturite teisių atlikti šį veiksmą.'
    return `Klaida ${response.status}.`
  }

  try {
    const data = JSON.parse(text)
    if (data.errors) {
      return Object.values(data.errors).flat().join(' ')
    }
    return data.title ?? text
  } catch {
    return text
  }
}