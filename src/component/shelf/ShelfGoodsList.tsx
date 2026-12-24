import { Flex, Text } from "@chakra-ui/react"
import { SKUBadge } from "component/badge/SKUBadge"
import { StorageGoodPhoto } from "component/storageGood/StorageGoodPhoto"
import { FC } from "react"
import { StorageGood } from "type/storage/storageGood"
import { WithId } from "type/withId"
import { formatNumber } from "util/formatting"

interface ShelfGoodsListProps {
  good: Omit<WithId<StorageGood>, "shelf">
}

export const ShelfGoodsList: FC<ShelfGoodsListProps> = (props) => {
  const { good } = props

  return (
    <Flex bgColor="gray.100" p={3} borderRadius={8} gap={3}>
      <StorageGoodPhoto good={good} size={16} />
      <Flex minW={0} direction="column" gap={1} overflowWrap="anywhere">
        <SKUBadge sku={good.uniquename} whiteSpace="normal" maxW="full" />
        <Text fontSize="lg" fontWeight="medium">
          {good.name}
        </Text>
        <Text fontSize="md" color="gray.600">
          Total Quantity: {formatNumber(good.quantity)}
        </Text>
      </Flex>
    </Flex>
  )
}
