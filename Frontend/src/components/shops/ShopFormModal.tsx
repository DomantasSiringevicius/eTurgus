import { createShop } from '../../api/shops/createShop.ts'
import { updateShop } from '../../api/shops/updateShop.ts'
import type { Shop } from '../../types/shops/Shop.ts'
import type { ShopFormValues } from '../../types/shops/ShopFormValues.ts'
import Modal from '../common/Modal.tsx'
import ShopForm from './ShopForm.tsx'

interface ShopFormModalProps {
  shop: Shop | null
  onClose: () => void
  onSaved: (message: string) => void
}

const emptyValues: ShopFormValues = {
  name: '',
  description: '',
  contactEmail: '',
  contactPhone: '',
}

function ShopFormModal({ shop, onClose, onSaved }: ShopFormModalProps) {
  const initialValues: ShopFormValues = shop
    ? {
        name: shop.name,
        description: shop.description,
        contactEmail: shop.contactEmail,
        contactPhone: shop.contactPhone,
      }
    : emptyValues

  async function handleSubmit(values: ShopFormValues) {
    if (shop) {
      await updateShop(shop.id, values)
      onSaved(`Parduotuvė „${values.name}“ atnaujinta.`)
    } else {
      await createShop(values)
      onSaved(`Parduotuvė „${values.name}“ sukurta.`)
    }
  }

  return (
    <Modal title={shop ? 'Redaguoti parduotuvę' : 'Nauja parduotuvė'} onClose={onClose}>
      <ShopForm
        initialValues={initialValues}
        submitLabel={shop ? 'Išsaugoti' : 'Sukurti'}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}

export default ShopFormModal
