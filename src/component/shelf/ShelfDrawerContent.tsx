import {
  Button,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  Flex,
  Text,
  useDisclosure,
} from "@chakra-ui/react"
import { NoPermissionTooltip } from "component/NoPermissionTooltip"
import { ShelfDeleteModal } from "component/shelf/ShelfDeleteModal"
import { ShelfGoodsList } from "component/shelf/ShelfGoodsList"
import { ShelfModal } from "component/shelf/ShelfModal"
import { useUserPermissions } from "hook/useUserPermissions"
import { FC } from "react"
import { FiEdit, FiTrash2 } from "react-icons/fi"
import { ShelfWithStorageGoods } from "type/shelf/shelf"
import { ShelfPlacement } from "type/shelf/shelfPlacement"
import { WithId } from "type/withId"

interface ShelfDrawerContentProps {
  placement: WithId<ShelfPlacement>
  shelfWithGoods: ShelfWithStorageGoods
  fullCode: string
}

export const ShelfDrawerContent: FC<ShelfDrawerContentProps> = (props) => {
  const { placement, shelfWithGoods, fullCode } = props
  const { shelf_placement, storage_goods, ...shelf } = shelfWithGoods

  const { canEditShelves, canDeleteShelves } = useUserPermissions()
  const edit = useDisclosure()
  const remove = useDisclosure()

  return (
    <DrawerContent>
      <DrawerCloseButton />
      <DrawerHeader pr={12} overflowWrap="anywhere">
        {fullCode} · Storage Goods
      </DrawerHeader>

      <DrawerBody>
        <Flex direction="column" gap={3}>
          {shelf.description && (
            <Text whiteSpace="pre-wrap" overflowWrap="anywhere">
              {shelf.description}
            </Text>
          )}
          {storage_goods?.length ? (
            storage_goods.map((good) => (
              <ShelfGoodsList key={good.id} good={good} />
            ))
          ) : (
            <Text fontSize="sm" color="gray" textAlign="center">
              No Storage Goods on Shelf
            </Text>
          )}
        </Flex>
      </DrawerBody>

      <DrawerFooter gap={3}>
        <NoPermissionTooltip
          hasPermission={canEditShelves}
          action="edit shelves"
          w="full"
        >
          <Button
            w="full"
            leftIcon={<FiEdit />}
            isDisabled={!canEditShelves}
            onClick={edit.onOpen}
          >
            Edit
          </Button>
        </NoPermissionTooltip>
        <NoPermissionTooltip
          hasPermission={canDeleteShelves}
          action="delete shelves"
          w="full"
        >
          <Button
            w="full"
            variant="danger"
            leftIcon={<FiTrash2 />}
            isDisabled={!canDeleteShelves}
            onClick={remove.onOpen}
          >
            Delete
          </Button>
        </NoPermissionTooltip>
      </DrawerFooter>

      <ShelfModal
        placement={placement}
        prevShelf={shelf}
        isOpen={edit.isOpen}
        onClose={edit.onClose}
      />
      <ShelfDeleteModal
        placement={placement}
        shelf={shelf}
        isOpen={remove.isOpen}
        onClose={remove.onClose}
      />
    </DrawerContent>
  )
}
