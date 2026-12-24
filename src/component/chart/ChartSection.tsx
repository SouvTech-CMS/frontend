import { Flex, Heading } from "@chakra-ui/react"
import {
  FiltersPopover,
  FiltersPopoverProps,
} from "component/chart/FiltersPopover"
import { Container, ContainerProps } from "component/Container"
import { FCC } from "type/fcc"

interface ChartSectionProps extends FiltersPopoverProps, ContainerProps {
  title: string
}

export const ChartSection: FCC<ChartSectionProps> = (props) => {
  const {
    title,
    children,
    withDatesFilter,
    withShopFilter,
    withCountryFilter,
    withStateFilter,
    ...containerProps
  } = props

  return (
    <Container {...containerProps}>
      {/* Header */}
      <Flex
        w="full"
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        gap={3}
      >
        {/* Title */}
        <Flex>
          <Heading size="lg" fontWeight="medium">
            {title}
          </Heading>
        </Flex>

        {/* Filters */}
        <FiltersPopover
          withDatesFilter={withDatesFilter}
          withShopFilter={withShopFilter}
          withCountryFilter={withCountryFilter}
          withStateFilter={withStateFilter}
        />
      </Flex>

      {/* Chart */}
      {children}
    </Container>
  )
}
