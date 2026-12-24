import {
  Badge,
  Button,
  Drawer,
  Flex,
  Text,
  useDisclosure,
} from "@chakra-ui/react"
import { ModalBackgroundBlur } from "component/ModalBackgroundBlur"
import { ShelfDrawerContent } from "component/shelf/ShelfDrawerContent"
import { FC } from "react"
import { FiChevronRight } from "react-icons/fi"
import { ShelfWithStorageGoods } from "type/shelf/shelf"
import { ShelfPlacement } from "type/shelf/shelfPlacement"
import { WithId } from "type/withId"
import { combineShelfWithPlacementCode } from "util/shelf"

interface ShelfWithGoodsCardProps {
  placement: WithId<ShelfPlacement>
  shelfWithGoods: ShelfWithStorageGoods
}

export const ShelfWithGoodsCard: FC<ShelfWithGoodsCardProps> = (props) => {
  const { placement, shelfWithGoods } = props
  const { isOpen, onOpen, onClose } = useDisclosure()

  const fullCode = combineShelfWithPlacementCode(
    placement.name_hash,
    shelfWithGoods.name,
  )
  const totalQuantity = shelfWithGoods.storage_goods?.reduce(
    (total, good) => total + good.quantity,
    0,
  )

  return (
    <>
      <Button
        w="full"
        h={14}
        minW={0}
        px={3}
        gap={2}
        bgColor="gray.100"
        variant="newCard"
        borderRadius={10}
        fontSize="lg"
        fontWeight="bold"
        title={fullCode}
        aria-haspopup="dialog"
        onClick={onOpen}
      >
        <Flex as="span" direction="column" flex={1} minW={0} gap={1}>
          <Text as="span" textAlign="left" isTruncated>
            {fullCode}
          </Text>
          {totalQuantity === 0 && (
            <Badge
              alignSelf="start"
              colorScheme="green"
              _dark={{ bg: "green.100", color: "green.800" }}
            >
              Empty
            </Badge>
          )}
        </Flex>
        <FiChevronRight />
      </Button>

      <Drawer size="sm" placement="right" isOpen={isOpen} onClose={onClose}>
        <ModalBackgroundBlur />
        <ShelfDrawerContent
          placement={placement}
          shelfWithGoods={shelfWithGoods}
          fullCode={fullCode}
        />
      </Drawer>
    </>
  )
}
