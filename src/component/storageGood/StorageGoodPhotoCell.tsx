import { Center, Td } from "@chakra-ui/react"
import { StorageGoodPhoto } from "component/storageGood/StorageGoodPhoto"
import { FC } from "react"
import { StorageGood } from "type/storage/storageGood"
import { WithId } from "type/withId"

interface StorageGoodPhotoCellProps {
  good: WithId<StorageGood>
}

export const StorageGoodPhotoCell: FC<StorageGoodPhotoCellProps> = (props) => {
  const { good } = props

  return (
    <Td p={0} w="112px" minW="112px">
      {good.photo_id && (
        <Center py={2}>
          <StorageGoodPhoto good={good} size={20} />
        </Center>
      )}
    </Td>
  )
}
