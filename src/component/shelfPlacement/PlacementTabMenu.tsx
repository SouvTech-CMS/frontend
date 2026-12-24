import {
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Portal,
} from "@chakra-ui/react"
import { useUserPermissions } from "hook/useUserPermissions"
import { FC } from "react"
import { FiEdit, FiMoreVertical, FiTrash2 } from "react-icons/fi"

interface PlacementTabMenuProps {
  onEdit: () => void
  onDelete: () => void
}

export const PlacementTabMenu: FC<PlacementTabMenuProps> = (props) => {
  const { onEdit, onDelete } = props

  const { canEditShelvesPlacements, canDeleteShelvesPlacements } =
    useUserPermissions()

  return (
    <Menu>
      <MenuButton
        as={IconButton}
        aria-label="Actions"
        size="sm"
        icon={<FiMoreVertical />}
        variant="ghost"
      />

      <Portal>
        <MenuList>
          <MenuItem
            icon={<FiEdit />}
            onClick={onEdit}
            isDisabled={!canEditShelvesPlacements}
          >
            Edit
          </MenuItem>

          <MenuItem
            icon={<FiTrash2 />}
            color="red"
            onClick={onDelete}
            isDisabled={!canDeleteShelvesPlacements}
          >
            Delete
          </MenuItem>
        </MenuList>
      </Portal>
    </Menu>
  )
}
