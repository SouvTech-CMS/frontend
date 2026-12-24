import { Flex, Text } from "@chakra-ui/react"
import { ShelfBadge } from "component/badge/ShelfBadge"
import { SKUBadge } from "component/badge/SKUBadge"
import { StorageGoodPhoto } from "component/storageGood/StorageGoodPhoto"
import { FC } from "react"
import { GoodDetails } from "type/order/good"
import { StorageGoodInGood } from "type/storage/storageGood"
import { WithId } from "type/withId"
import { formatNumber } from "util/formatting"

interface ProcessingStorageGoodProps {
  storageGoodDetails: StorageGoodInGood
  goodDetails: WithId<GoodDetails>
}

export const ProcessingStorageGood: FC<ProcessingStorageGoodProps> = (
  props,
) => {
  const { storageGoodDetails, goodDetails } = props

  const { storage_good } = storageGoodDetails

  const sku = storage_good.uniquename
  const name = storage_good.name
  const quantityInStorage = storage_good.quantity
  const quantityForEngraving =
    storageGoodDetails.in_good_quantity * goodDetails.quantity

  const { shelf } = storage_good

  return (
    <Flex
      w="full"
      bg="gray.50"
      borderWidth={1}
      borderColor="thinBorder"
      borderRadius="lg"
      overflow="hidden"
      gap={2}
    >
      <StorageGoodPhoto good={storage_good} size="card" />
      <Flex minW={0} direction="column" gap={1} p={3}>
        <Text fontSize="lg" overflowWrap="anywhere">
          <SKUBadge sku={sku} mr={2} whiteSpace="normal" maxW="full" />
          {name}
        </Text>

        <Flex alignItems="baseline" gap={2} flexWrap="wrap">
          <Text fontWeight="semibold">
            x{formatNumber(quantityForEngraving)}
          </Text>
          <Text fontSize="sm" color="gray.600">
            {formatNumber(quantityInStorage)} in storage
          </Text>
        </Flex>

        {/* Shelves */}
        <Flex direction="row" flexWrap="wrap" alignItems="center" gap={2}>
          <Text fontSize="md" fontWeight="semibold">
            Shelves:
          </Text>

          {shelf?.length ? (
            <Flex direction="row" flexWrap="wrap" alignItems="center" gap={1}>
              {shelf.map((shelfWithPlacement, index) => (
                <ShelfBadge key={index} shelf={shelfWithPlacement} />
              ))}
            </Flex>
          ) : (
            <Text fontSize="md">—</Text>
          )}
        </Flex>
      </Flex>
    </Flex>
  )
}
