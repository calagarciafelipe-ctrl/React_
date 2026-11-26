import { useActionState, useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import Input from './Input'
import SubmitButton from './SubmitButton'

const CATEGORIES = ['Desayuno', 'Almuerzo', 'Cena', 'Postre', 'Bebida']
const DIFFICULTIES = ['Fácil', 'Media', 'Difícil']
const FIELD_ORDER = ['title', 'prepTime', 'servings', 'description', 'authorName', 'email']

const toFormState = (recipe) => ({
  title: recipe?.title ?? '',
  category: recipe?.category ?? CATEGORIES[0],
  difficulty: recipe?.difficulty ?? DIFFICULTIES[0],
  prepTime: recipe?.prepTime ?? '',
  servings: recipe?.servings ?? '',
  description: recipe?.description ?? '',
  authorName: recipe?.author.name ?? '',
  email: recipe?.author.email ?? '',
  bio: recipe?.author.bio ?? '',
  ingredients: recipe
    ? recipe.ingredients.map((i) => ({ ...i, id: crypto.randomUUID() }))
    : [{ id: crypto.randomUUID(), name: '', quantity: '' }],
  steps: recipe
    ? recipe.steps.map((text) => ({ id: crypto.randomUUID(), text }))
    : [{ id: crypto.randomUUID(), text: '' }],
})

const validate = (f) => {
  const e = {}
  const prep = Number(f.prepTime)
  const servings = Number(f.servings)
  if (!f.title.trim()) e.title = 'Escribe el título de la receta.'
  if (!Number.isInteger(prep) || prep <= 0) e.prepTime = 'El tiempo debe ser un entero mayor que 0.'
  if (!Number.isInteger(servings) || servings < 1 || servings > 20) e.servings = 'Las porciones deben estar entre 1 y 20.'
  if (!f.description.trim()) e.description = 'Agrega una descripción corta.'
  if (!f.authorName.trim()) e.authorName = 'Escribe tu nombre.'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Escribe un correo válido.'
  if (!f.ingredients.some((i) => i.name.trim() && i.quantity.trim())) e.ingredients = 'Agrega al menos un ingrediente con nombre y cantidad.'
  if (!f.steps.some((s) => s.text.trim())) e.steps = 'Agrega al menos un paso.'
  return e
}

const buildPayload = (f, recipe) => ({
  ...(recipe ?? { favorite: false, createdAt: new Date().toISOString() }),
  title: f.title.trim(),
  category: f.category,
  difficulty: f.difficulty,
  prepTime: Number(f.prepTime),
  servings: Number(f.servings),
  description: f.description.trim(),
  ingredients: f.ingredients
    .filter((i) => i.name.trim() && i.quantity.trim())
    .map((i) => ({ name: i.name.trim(), quantity: i.quantity.trim() })),
  steps: f.steps.map((s) => s.text.trim()).filter(Boolean),
  author: { name: f.authorName.trim(), email: f.email.trim(), bio: f.bio.trim() },
})

const smallBtn = 'border rounded-lg px-3 py-1 text-sm'

const RecipeForm = ({ recipe, onSave, heading }) => {
  const [form, setForm] = useState(() => toFormState(recipe))
  const refs = useRef({})

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  const updateRow = (key, id, patch) =>
    setForm((f) => ({ ...f, [key]: f[key].map((r) => (r.id === id ? { ...r, ...patch } : r)) }))
  const removeRow = (key, id) => setForm((f) => ({ ...f, [key]: f[key].filter((r) => r.id !== id) }))
  const addRow = (key, row) => setForm((f) => ({ ...f, [key]: [...f[key], { id: crypto.randomUUID(), ...row }] }))

  // React 19: la acción del <form> + useActionState manejan validación y envío
  const [state, formAction] = useActionState(
    async () => {
      const errors = validate(form)
      if (Object.keys(errors).length > 0) return { errors }
      try {
        await onSave(buildPayload(form, recipe))
        return { errors: {} }
      } catch {
        toast.error('No se pudo guardar la receta')
        return { errors: { form: 'El servidor no respondió. Intenta de nuevo.' } }
      }
    },
    { errors: {} }
  )

  // Enfoca el primer campo con error
  useEffect(() => {
    const first = FIELD_ORDER.find((k) => state.errors[k])
    if (first) refs.current[first]?.focus()
  }, [state])

  const err = state.errors
  const ref = (key) => (el) => {
    refs.current[key] = el
  }

  return (
    <form action={formAction} className="bg-white rounded-2xl shadow p-6 max-w-3xl mx-auto grid gap-4">
      <h1 className="text-3xl font-bold">{heading}</h1>
      {err.form && <p role="alert" className="text-red-600">{err.form}</p>}

      <Input id="title" label="Título" ref={ref('title')} value={form.title} onChange={set('title')} error={err.title} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="category" label="Categoría" as="select" value={form.category} onChange={set('category')}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </Input>
        <Input id="difficulty" label="Dificultad" as="select" value={form.difficulty} onChange={set('difficulty')}>
          {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
        </Input>
        <Input id="prepTime" label="Tiempo (minutos)" type="number" ref={ref('prepTime')} value={form.prepTime} onChange={set('prepTime')} error={err.prepTime} />
        <Input id="servings" label="Porciones" type="number" ref={ref('servings')} value={form.servings} onChange={set('servings')} error={err.servings} />
      </div>
      <Input id="description" label="Descripción" as="textarea" rows="3" ref={ref('description')} value={form.description} onChange={set('description')} error={err.description} />

      <fieldset className="grid gap-2">
        <legend className="font-semibold mb-1">Ingredientes</legend>
        {form.ingredients.map((i, index) => (
          <div key={i.id} className="flex gap-2 items-end">
            <Input id={`ing-name-${i.id}`} label={`Ingrediente ${index + 1}`} value={i.name} onChange={(e) => updateRow('ingredients', i.id, { name: e.target.value })} />
            <Input id={`ing-qty-${i.id}`} label="Cantidad" value={i.quantity} onChange={(e) => updateRow('ingredients', i.id, { quantity: e.target.value })} />
            <button type="button" className={smallBtn} aria-label={`Quitar ingrediente ${index + 1}`} onClick={() => removeRow('ingredients', i.id)}>Quitar</button>
          </div>
        ))}
        {err.ingredients && <p className="text-sm text-red-600">{err.ingredients}</p>}
        <button type="button" className={`${smallBtn} self-start`} onClick={() => addRow('ingredients', { name: '', quantity: '' })}>Agregar ingrediente</button>
      </fieldset>

      <fieldset className="grid gap-2">
        <legend className="font-semibold mb-1">Pasos</legend>
        {form.steps.map((s, index) => (
          <div key={s.id} className="flex gap-2 items-end">
            <Input id={`step-${s.id}`} label={`Paso ${index + 1}`} value={s.text} onChange={(e) => updateRow('steps', s.id, { text: e.target.value })} />
            <button type="button" className={smallBtn} aria-label={`Quitar paso ${index + 1}`} onClick={() => removeRow('steps', s.id)}>Quitar</button>
          </div>
        ))}
        {err.steps && <p className="text-sm text-red-600">{err.steps}</p>}
        <button type="button" className={`${smallBtn} self-start`} onClick={() => addRow('steps', { text: '' })}>Agregar paso</button>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="authorName" label="Tu nombre" ref={ref('authorName')} value={form.authorName} onChange={set('authorName')} error={err.authorName} />
        <Input id="email" label="Correo" type="email" ref={ref('email')} value={form.email} onChange={set('email')} error={err.email} />
      </div>
      <Input id="bio" label="Sobre ti (opcional)" value={form.bio} onChange={set('bio')} />

      <div><SubmitButton>Guardar receta</SubmitButton></div>
    </form>
  )
}

export default RecipeForm
