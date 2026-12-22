import { Button, useDisclosure } from "@chakra-ui/react"
import { ShelfModal } from "component/shelf/ShelfModal"
import { FC } from "react"
import { FiPlus } from "react-icons/fi"
import { ShelfPlacement } from "type/shelf/shelfPlacement"
import { WithId } from "type/withId"

interface NewShelfBtnProps {
  placement: WithId<ShelfPlacement>
  placementsList: WithId<ShelfPlacement>[]
}

export const NewShelfBtn: FC<NewShelfBtnProps> = (props) => {
  const { placement, placementsList } = props

  const {
    isOpen: isShelfCreateModalOpen,
    onOpen: onShelfCreateModalOpen,
    onClose: onShelfCreateModalClose,
  } = useDisclosure()

  return (
    <>
      <Button
        w="full"
        h={14}
        variant="outline"
        border="2px dashed"
        borderColor="gray.300"
        color="gray.600"
        fontSize="lg"
        fontWeight="bold"
        borderRadius={10}
        leftIcon={<FiPlus />}
        onClick={onShelfCreateModalOpen}
      >
        New shelf
      </Button>

      <ShelfModal
        placement={placement}
        placementsList={placementsList}
        isOpen={isShelfCreateModalOpen}
        onClose={onShelfCreateModalClose}
      />
    </>
  )
}
