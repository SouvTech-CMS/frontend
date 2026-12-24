import { Box, Button } from "@chakra-ui/react"
import { useTableContext } from "context/table"

interface SearchFiltersClearBtnProps {
  isLoading?: boolean
}

export const SearchFiltersClearBtn = <
  SearchFilterType extends Record<string, unknown>,
>(
  props: SearchFiltersClearBtnProps,
) => {
  const { isLoading } = props

  const { setSearchFilter } = useTableContext<SearchFilterType>()

  const handleClearSearchFiltersClear = () => {
    setSearchFilter(undefined)
  }

  return (
    <Button
      variant="secondary"
      aria-label="Clear Search Filters"
      onClick={handleClearSearchFiltersClear}
      isLoading={isLoading}
    >
      Clear
      <Box as="span" display={{ base: "none", xl: "inline" }} ml={1}>
        Search Filters
      </Box>
    </Button>
  )
}
