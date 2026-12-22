import { Button, Flex, Grid } from "@chakra-ui/react"
import { ShelfBadge } from "component/badge/ShelfBadge"
import { ShopBadge } from "component/badge/ShopBadge"
import { SKUBadge } from "component/badge/SKUBadge"
import { StorageGoodPhotoPicker } from "component/storageGood/StorageGoodPhotoPicker"
import { StorageGoodPropertyRow } from "component/storageGood/StorageGoodPropertyRow"
import { useUserPermissions } from "hook/useUserPermissions"
import { FC, useState } from "react"
import { useStorageGoodPhotoMutation } from "service/storage/storageGood"
import { FullStorageGood } from "type/storage/storageGood"
import { WithId } from "type/withId"
import { formatNumber } from "util/formatting"

interface StorageGoodPropertiesProps {
  storageGood: WithId<FullStorageGood>
}

export const StorageGoodProperties: FC<StorageGoodPropertiesProps> = (
  props,
) => {
  const { storageGood } = props

  const { canEditStorage } = useUserPermissions()
  const [photo, setPhoto] = useState<File>()
  const photoMutation = useStorageGoodPhotoMutation()

  const shops = storageGood.shops
  const shelves = storageGood.shelf

  const storageGoodPropertiesList = [
    // SKU segment
    {
      name: "SKU segment",
      value: <SKUBadge sku={storageGood.uniquename} />,
    },
    // Name
    {
      name: "Name",
      value: storageGood.name,
    },
    {
      name: "Photo",
      value: (
        <Flex direction="column" gap={2}>
          <StorageGoodPhotoPicker
            good={storageGood}
            file={photo}
            onChange={setPhoto}
            isDisabled={photoMutation.isLoading}
          />
          {photo && canEditStorage && (
            <Button
              w="fit-content"
              size="sm"
              isLoading={photoMutation.isLoading}
              onClick={() =>
                photoMutation.mutate(
                  { id: storageGood.id, file: photo },
                  { onSuccess: () => setPhoto(undefined) },
                )
              }
            >
              Save photo
            </Button>
          )}
        </Flex>
      ),
    },
    // Quantity
    {
      name: "Quantity",
      value: formatNumber(storageGood.quantity),
    },
    // Description
    {
      name: "Description",
      value: storageGood.description,
    },
    // Shops
    {
      name: "Shops",
      value: (
        <Flex direction="column" gap={1}>
          {shops?.map((shop, index) => <ShopBadge key={index} shop={shop} />)}
        </Flex>
      ),
    },
    // Shelves
    {
      name: "Shelves",
      value: (
        <Flex direction="column" gap={1}>
          {shelves?.map((shelf, index) => (
            <ShelfBadge key={index} shelf={shelf} />
          ))}
        </Flex>
      ),
    },
  ]

  return (
    <Grid
      h="fit-content"
      w="fit-content"
      templateColumns="repeat(2, auto)"
      rowGap={5}
      columnGap={10}
    >
      {storageGoodPropertiesList.map(({ name, value }, index) => (
        <StorageGoodPropertyRow key={index} name={name} value={value} />
      ))}
    </Grid>
  )
}
