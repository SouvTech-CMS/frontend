import { Box, Flex, Tab, Text, useDisclosure } from "@chakra-ui/react"
import { PlacementDeleteModal } from "component/shelfPlacement/PlacementDeleteModal"
import { PlacementModal } from "component/shelfPlacement/PlacementModal"
import { PlacementTabMenu } from "component/shelfPlacement/PlacementTabMenu"
import { FC } from "react"
import { PlacementWithShelvesWithStorageGoods } from "type/shelf/shelfPlacement"

interface PlacementTabProps {
  placement: PlacementWithShelvesWithStorageGoods
}

export const PlacementTab: FC<PlacementTabProps> = (props) => {
  const { placement } = props

  const { shelf, ...placementWithoutShelf } = placement

  const {
    isOpen: isPlacementUpdateModalOpen,
    onOpen: onPlacementUpdateModalOpen,
    onClose: onPlacementUpdateModalClose,
  } = useDisclosure()

  const {
    isOpen: isPlacementDeleteModalOpen,
    onOpen: onPlacementDeleteModalOpen,
    onClose: onPlacementDeleteModalClose,
  } = useDisclosure()

  return (
    <>
      <Flex position="relative" flex="1 0 auto" alignItems="center">
        <Tab
          h={12}
          w="full"
          mb={0}
          fontWeight="bold"
          border="none"
          borderRadius={10}
          whiteSpace="nowrap"
          pr={11}
          justifyContent="flex-start"
        >
          <Text fontSize="lg">
            {placement.name} ({placement.name_hash})
          </Text>
        </Tab>
        <Box position="absolute" right={1}>
          <PlacementTabMenu
            onEdit={onPlacementUpdateModalOpen}
            onDelete={onPlacementDeleteModalOpen}
          />
        </Box>
      </Flex>

      {/* Modals */}
      <>
        <PlacementModal
          prevPlacement={placementWithoutShelf}
          isOpen={isPlacementUpdateModalOpen}
          onClose={onPlacementUpdateModalClose}
        />

        <PlacementDeleteModal
          placement={placementWithoutShelf}
          isOpen={isPlacementDeleteModalOpen}
          onClose={onPlacementDeleteModalClose}
        />
      </>
    </>
  )
}
