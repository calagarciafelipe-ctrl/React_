const BASE = '/api/recipes'

// Revisa response.ok y lanza un error si la respuesta no es exitosa
const request = async (url, options) => {
  const response = await fetch(url, options)
  if (!response.ok) throw new Error(`La API respondió con error ${response.status}`)
  return response.json()
}

const withBody = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

export const getRecipes = () => request(BASE)

export const getLatestRecipes = async () => {
  const result = await request(`${BASE}?_sort=-createdAt&_page=1&_per_page=3`)
  return result.data // json-server 1.x devuelve los datos en "data"
}

export const getRecipe = (id) => request(`${BASE}/${id}`)
export const createRecipe = (recipe) => request(BASE, withBody('POST', recipe))
export const updateRecipe = (id, recipe) => request(`${BASE}/${id}`, withBody('PUT', recipe))
export const setFavorite = (id, favorite) => request(`${BASE}/${id}`, withBody('PATCH', { favorite }))
export const deleteRecipe = (id) => request(`${BASE}/${id}`, { method: 'DELETE' })
