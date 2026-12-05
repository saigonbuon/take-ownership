import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { api } from '../api'
import { categoryNames, gradeMeanings } from '../format'
import { needsBattery, toFields, toInput, wholeNumber, type ProductFields } from '../productForm'
import type { Product } from '../types'
import { useLoad } from '../useLoad'
import { required } from '../validate'
import { Photo } from './ProductBits'

interface Props {
  product?: Product
  onSaved: (saved: Product) => void
  onCancel: () => void
}

export default function ProductForm({ product, onSaved, onCancel }: Props) {
  const { data: images } = useLoad(api.images, 'images')
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<ProductFields>({ defaultValues: toFields(product) })
  const [failure, setFailure] = useState('')
  const category = watch('category')
  const image = watch('image')

  const save = handleSubmit(async (fields) => {
    setFailure('')
    try {
      onSaved(await api.saveProduct(toInput(fields), product?.id))
    } catch (e) {
      setFailure((e as Error).message)
    }
  })

  const error = (name: keyof ProductFields) =>
    errors[name] && <p className="error" role="alert">{errors[name].message}</p>

  // The photo list must be loaded first, so the current photo stays selected.
  if (!images) return <p>Loading</p>

  return (
    <form className="panel form" onSubmit={save} noValidate>
      <h2 className="wide">{product ? `Edit ${product.name}` : 'Add product'}</h2>
      <div>
        <label>Name<input {...register('name', { validate: required('Name') })} /></label>
        {error('name')}
      </div>
      <label>
        Category
        <select {...register('category')}>
          {Object.entries(categoryNames).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </label>
      <label>
        Grade
        <select {...register('grade')}>
          {Object.entries(gradeMeanings).map(([value, meaning]) => <option key={value} value={value}>{value} - {meaning}</option>)}
        </select>
      </label>
      <div>
        <label>
          Battery (%)
          <input inputMode="numeric" disabled={!needsBattery(category)} placeholder={needsBattery(category) ? '0 to 100' : 'Not used for accessories'}
            {...register('battery', { validate: (value, fields) => !needsBattery(fields.category) || wholeNumber('Battery', 100)(value ?? '') })} />
        </label>
        {needsBattery(category) && error('battery')}
      </div>
      <div>
        <label>Price (₫)<input inputMode="numeric" {...register('price', { validate: wholeNumber('Price') })} /></label>
        {error('price')}
      </div>
      <div>
        <label>Stock<input inputMode="numeric" {...register('stock', { validate: wholeNumber('Stock') })} /></label>
        {error('stock')}
      </div>
      <label>
        Photo
        <select {...register('image')}>
          <option value="">No photo</option>
          {images.map((path) => <option key={path} value={path}>{path.replace('images/', '')}</option>)}
        </select>
      </label>
      <div className="thumb"><Photo product={{ name: 'Selected photo', image: image || null }} /></div>
      <label className="wide">Description<textarea rows={3} {...register('description')} /></label>
      {failure && <p className="error wide" role="alert">{failure}</p>}
      <div className="row wide">
        <button type="submit" disabled={isSubmitting}>Save product</button>
        <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
