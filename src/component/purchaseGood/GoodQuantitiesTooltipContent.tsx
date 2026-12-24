import { Flex, Text } from "@chakra-ui/react"
import { FC } from "react"
import { formatNumber } from "util/formatting"

interface GoodQuantitiesTooltipContentProps {
  totalQuantity: number
  inDeliveryQuantity: number
}

export const GoodQuantitiesTooltipContent: FC<
  GoodQuantitiesTooltipContentProps
> = (props) => {
  const { totalQuantity, inDeliveryQuantity } = props

  return (
    <Flex direction="column" gap={1}>
      <Text color="white">
        In delivery QTY: {formatNumber(inDeliveryQuantity)}
      </Text>
      <Text color="white">Total QTY: {formatNumber(totalQuantity)}</Text>
    </Flex>
  )
}
