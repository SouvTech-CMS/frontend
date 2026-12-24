import { Grid } from "@chakra-ui/react"
import { NewShelfBtn } from "component/shelf/NewShelfBtn"
import { ShelfWithGoodsCard } from "component/shelf/ShelfWithGoodsCard"
import { useUserPermissions } from "hook/useUserPermissions"
import { FC } from "react"
import { PlacementWithShelvesWithStorageGoods } from "type/shelf/shelfPlacement"

interface PlacementTabContentProps {
  placement: PlacementWithShelvesWithStorageGoods
  placementsList: PlacementWithShelvesWithStorageGoods[]
}

export const PlacementTabContent: FC<PlacementTabContentProps> = (props) => {
  const { placement, placementsList } = props

  const { canEditShelves } = useUserPermissions()

  return (
    <Grid
      w="full"
      minW={0}
      templateColumns="repeat(auto-fill, minmax(min(100%, 160px), 1fr))"
      gap={3}
    >
      {canEditShelves && (
        <NewShelfBtn placement={placement} placementsList={placementsList} />
      )}

      {placement.shelf?.map((shelf) => (
        <ShelfWithGoodsCard
          key={shelf.id}
          placement={placement}
          shelfWithGoods={shelf}
        />
      ))}
    </Grid>
  )
}
