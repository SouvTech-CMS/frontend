import {
  Button,
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Textarea,
} from "@chakra-ui/react"
import { ModalBackgroundBlur } from "component/ModalBackgroundBlur"
import { ShelvesSelect } from "component/select/ShelvesSelect"
import { ShopsSelect } from "component/select/ShopsSelect"
import { StorageGoodPhotoPicker } from "component/storageGood/StorageGoodPhotoPicker"
import { useUserContext } from "context/user"
import { useUserPermissions } from "hook/useUserPermissions"
import { FC, useEffect, useState } from "react"
import { FiAlignLeft, FiHash, FiLayers, FiType } from "react-icons/fi"
import {
  useStorageGoodCreateMutation,
  useStorageGoodPhotoMutation,
  useStorageGoodUpdateMutation,
} from "service/storage/storageGood"
import { ModalProps } from "type/modalProps"
import {
  FullStorageGood,
  StorageGood,
  StorageGoodCreate,
  StorageGoodUpdate,
} from "type/storage/storageGood"
import { WithId } from "type/withId"
import { notify } from "util/toasts"

interface StorageGoodModalProps extends ModalProps {
  prevGood?: WithId<FullStorageGood>
}

const newGood: StorageGood = {
  uniquename: "",
  name: "",
  quantity: NaN,
}

export const StorageGoodModal: FC<StorageGoodModalProps> = (props) => {
  const { prevGood, isOpen, onClose } = props

  const { isUserAdmin } = useUserContext()

  const { canEditStorage } = useUserPermissions()
  const isNewGood = !prevGood
  const [photo, setPhoto] = useState<File>()
  const [isGoodEdited, setIsGoodEdited] = useState(false)
  const isPhotoOnly = !isNewGood && !isGoodEdited && !!photo
  const photoMutation = useStorageGoodPhotoMutation()

  const [good, setGood] = useState<StorageGood>(prevGood || newGood)
  const prevGoodQuantity = prevGood?.quantity

  const prevShopsIds = prevGood?.shops?.map((shop) => shop.id)
  const [shopsIds, setShopsIds] = useState<number[]>(prevShopsIds || [])

  const prevShelvesIds = prevGood?.shelf?.map((shelf) => shelf.id)
  const [shelvesIds, setShelvesIds] = useState<number[]>(prevShelvesIds || [])

  const storageGoodCreateMutation = useStorageGoodCreateMutation()
  const storageGoodUpdateMutation = useStorageGoodUpdateMutation()

  const isLoading =
    storageGoodCreateMutation.isLoading ||
    storageGoodUpdateMutation.isLoading ||
    photoMutation.isLoading

  const isUniqueNameDisabled = isLoading
  const isUniqueNameReadOnly = !isNewGood && !isUserAdmin
  const isUniqueNameInvalid = !isUniqueNameDisabled && !good.uniquename?.trim()

  const isNameInvalid = !good.name?.trim()

  const isQuantityInvalid =
    Number.isNaN(good.quantity) ||
    good.quantity < 0 ||
    (!!prevGoodQuantity && prevGoodQuantity < good.quantity)

  const isSaveBtnDisabled =
    isLoading ||
    !canEditStorage ||
    (!isPhotoOnly &&
      (isUniqueNameInvalid || isNameInvalid || isQuantityInvalid))

  const handleStorageGoodChange = (param: string, value: number | string) => {
    setIsGoodEdited(true)
    setGood((prevGood) => ({
      ...prevGood,
      [param]: value,
    }))
  }

  const onStorageGoodUpdate = async () => {
    if (isSaveBtnDisabled) return

    // NOTE: Updating the good itself would trigger an unnecessary prime cost recalculation.
    if (prevGood && isPhotoOnly && photo) {
      photoMutation.mutate(
        { id: prevGood.id, file: photo },
        { onSuccess: onClose },
      )
      return
    }

    let id: number
    if (isNewGood) {
      const body: StorageGoodCreate = {
        storage_good: good,
        shops_ids: shopsIds,
        shelf: shelvesIds,
      }

      const created = await storageGoodCreateMutation.mutateAsync(body)
      id = created.id

      notify(`Storage Good #${good?.name} was created successfully`, "success")
    } else {
      // Remove additional info from good
      const {
        shops,
        storages,
        shelf,
        defects,
        quantity_color,
        quantity_colors,
        ...updatedGood
      } = good as FullStorageGood

      const body: StorageGoodUpdate = {
        storage_good: {
          ...updatedGood,
          id: prevGood.id,
        },
        shops_ids: shopsIds,
        shelf: shelvesIds,
      }

      await storageGoodUpdateMutation.mutateAsync(body)
      id = prevGood.id

      notify(
        `Storage Good #${prevGood?.id} was updated successfully`,
        "success",
      )
    }

    if (photo) {
      // NOTE: The item has already been saved. Never resubmit the creation if upload fails.
      photoMutation.mutate({ id, file: photo }, { onSettled: onClose })
    } else {
      onClose()
    }
  }

  useEffect(() => {
    setPhoto(undefined)
  }, [isOpen, prevGood?.id])

  useEffect(
    () => {
      setIsGoodEdited(false)
      if (isNewGood) {
        setGood(newGood)
        setShopsIds([])
        setShelvesIds([])
      } else {
        const { shops, ...allParams } = prevGood
        setGood(allParams)
        setShopsIds(prevShopsIds || [])
        setShelvesIds(prevShelvesIds || [])
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isOpen, isNewGood, prevGood],
  )

  return (
    <Modal
      size="2xl"
      isOpen={isOpen}
      onClose={onClose}
      closeOnEsc={!isLoading}
      closeOnOverlayClick={!isLoading}
    >
      <ModalBackgroundBlur />

      <ModalContent>
        <ModalHeader>
          {isNewGood ? "Create Storage Good" : `Storage Good #${prevGood.id}`}
        </ModalHeader>
        <ModalCloseButton isDisabled={isLoading} />

        <ModalBody>
          <Flex direction="column" gap={5}>
            <Flex gap={5}>
              <StorageGoodPhotoPicker
                compact
                good={prevGood}
                file={photo}
                onChange={setPhoto}
                isDisabled={isLoading}
              />
              <Flex direction="column" gap={5} flex={1} minW={0}>
                {/* SKU segment Input */}
                <InputGroup>
                  <InputLeftElement color="gray">
                    <FiHash />
                  </InputLeftElement>

                  <Input
                    placeholder="SKU segment"
                    value={good.uniquename}
                    type="text"
                    onChange={(e) => {
                      const value = e.target.value
                      handleStorageGoodChange("uniquename", value)
                    }}
                    isInvalid={isUniqueNameInvalid}
                    isDisabled={isUniqueNameDisabled}
                    isReadOnly={isUniqueNameReadOnly}
                  />
                </InputGroup>

                {/* Name Input */}
                <InputGroup>
                  <InputLeftElement color="gray">
                    <FiType />
                  </InputLeftElement>

                  <Input
                    placeholder="Name"
                    value={good.name}
                    type="text"
                    onChange={(e) => {
                      const value = e.target.value
                      handleStorageGoodChange("name", value)
                    }}
                    isInvalid={isNameInvalid}
                    isDisabled={isLoading}
                  />
                </InputGroup>

                {/* Quantity Input */}
                <InputGroup>
                  <InputLeftElement color="gray">
                    <FiLayers />
                  </InputLeftElement>

                  <Input
                    placeholder="Quantity"
                    value={good.quantity}
                    type="number"
                    onChange={(e) => {
                      const value = e.target.valueAsNumber
                      handleStorageGoodChange("quantity", value)
                    }}
                    isInvalid={isQuantityInvalid}
                    isDisabled={isLoading}
                  />
                </InputGroup>
              </Flex>
            </Flex>

            {/* Shops Select */}
            {isUserAdmin && (
              <ShopsSelect
                selectedShopsIds={shopsIds}
                onSelect={(ids) => {
                  setIsGoodEdited(true)
                  setShopsIds(ids)
                }}
                isFullWidth
              />
            )}

            {/* Shelves Select */}
            <ShelvesSelect
              selectedShelvesIds={shelvesIds}
              onSelect={(ids) => {
                setIsGoodEdited(true)
                setShelvesIds(ids)
              }}
            />

            {/* Description Input */}
            <InputGroup>
              <InputLeftElement color="gray">
                <FiAlignLeft />
              </InputLeftElement>

              <Input
                as={Textarea}
                placeholder="Description"
                value={good.description}
                type="text"
                onChange={(e) => {
                  const value = e.target.value
                  handleStorageGoodChange("description", value)
                }}
                isDisabled={isLoading}
              />
            </InputGroup>
          </Flex>
        </ModalBody>

        <ModalFooter>
          <Flex gap={5}>
            <Button
              onClick={onStorageGoodUpdate}
              isLoading={isLoading}
              isDisabled={isSaveBtnDisabled}
            >
              Save
            </Button>

            <Button
              variant="secondary"
              onClick={onClose}
              isDisabled={isLoading}
            >
              Cancel
            </Button>
          </Flex>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
