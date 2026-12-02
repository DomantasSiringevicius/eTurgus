import { createProduct } from '../../api/products/createProduct.ts'
import { updateProduct } from '../../api/products/updateProduct.ts'
import type { Product } from '../../types/products/Product.ts'
import type { ProductFormValues } from '../../types/products/ProductFormValues.ts'
import Modal from '../common/Modal.tsx'
import ProductForm from './ProductForm.tsx'

interface ProductFormModalProps {
  shopId: string
  product: Product | null
  onClose: () => void
  onSaved: (message: string) => void
}

const emptyValues: ProductFormValues = {
  name: '',
  description: '',
  price: 0,
  quantity: 1,
  pictureUri: '',
}

function ProductFormModal({ shopId, product, onClose, onSaved }: ProductFormModalProps) {
  const initialValues: ProductFormValues = product
    ? {
        name: product.name,
        description: product.description,
        price: product.price,
        quantity: product.quantity,
        pictureUri: product.pictureUri,
      }
    : emptyValues

  async function handleSubmit(values: ProductFormValues) {
    if (product) {
      await updateProduct(shopId, product.id, values)
      onSaved(`Prekė „${values.name}“ atnaujinta.`)
    } else {
      await createProduct(shopId, values)
      onSaved(`Prekė „${values.name}“ sukurta.`)
    }
  }

  return (
    <Modal title={product ? 'Redaguoti prekę' : 'Nauja prekė'} onClose={onClose}>
      <ProductForm
        initialValues={initialValues}
        submitLabel={product ? 'Išsaugoti' : 'Sukurti'}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}

export default ProductFormModal
