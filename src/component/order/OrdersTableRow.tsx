import { Flex, IconButton, Td, Text, Tooltip, Tr } from "@chakra-ui/react"
import { OrderStatusBadge } from "component/badge/OrderStatusBadge"
import { MarketplaceAvatar } from "component/marketplace/MarketplaceAvatar"
import { MarketplaceOrderLink } from "component/order/MarketplaceOrderLink"
import { OrderEngraverCards } from "component/orderProcessing/OrderEngraverCards"
import { FC } from "react"
import { FiExternalLink } from "react-icons/fi"
import { Link } from "react-router-dom"
import { Order } from "type/order/order"
import { WithId } from "type/withId"
import {
  formatNumber,
  numberWithCurrency,
  roundNumber,
  stringToDate,
} from "util/formatting"

interface OrdersTableRowProps {
  order: WithId<Order>
  isShowShop?: boolean
}

export const OrdersTableRow: FC<OrdersTableRowProps> = (props) => {
  const { order, isShowShop = true } = props

  const shop = order.shop

  const orderDate = stringToDate(order.date)?.toDateString()

  return (
    <Tr position="relative">
      {/* Order Id on Marketplace */}
      <Td>
        <MarketplaceOrderLink marketplaceOrderId={order.order_id} />
      </Td>

      {/* Shop */}
      {isShowShop && (
        <Td>
          <Flex alignItems="center" gap={2}>
            <MarketplaceAvatar marketplace={shop?.marketplace} />
            <Text>{shop?.name}</Text>
          </Flex>
        </Td>
      )}

      {/* Date */}
      <Td>
        <Text>{orderDate}</Text>
      </Td>

      {/* Status */}
      <Td>
        <OrderStatusBadge status={order.status} />
      </Td>

      {/* Quantity */}
      <Td>
        <Text>{formatNumber(order.quantity)}</Text>
      </Td>

      {/* Engraved By */}
      <Td
        sx={{
          "tr:nth-of-type(odd) &": {
            "--engraver-card-bg": "var(--chakra-colors-white)",
          },
        }}
      >
        {!!order.engravers?.length && (
          <OrderEngraverCards engravers={order.engravers} stacked />
        )}
      </Td>

      {/* Buyer Paid */}
      <Td>
        <Text>{numberWithCurrency(order.buyer_paid)}</Text>
      </Td>

      {/* Tax */}
      <Td>
        <Text>{numberWithCurrency(order.tax)}</Text>
      </Td>

      {/* Shipping */}
      <Td>
        <Text>{numberWithCurrency(order.shipping)}</Text>
      </Td>

      {/* Full Fee */}
      <Td>
        <Text>
          {/* TODO: remove order.shipping here */}
          {numberWithCurrency(roundNumber(order.full_fee - order.shipping))}
        </Text>
      </Td>

      {/* Profit */}
      <Td>
        <Text>{numberWithCurrency(roundNumber(order.profit))}</Text>
      </Td>

      {/* Order Info Btn */}
      <Td p={0}>
        <Flex alignItems="center">
          <Tooltip label="Open Order Details">
            <Link to={`/order/${order.id}`} target="_blank">
              <IconButton
                aria-label="open-order"
                variant="ghost"
                colorScheme="gray"
                icon={<FiExternalLink />}
              />
            </Link>
          </Tooltip>
        </Flex>
      </Td>
    </Tr>
  )
}
