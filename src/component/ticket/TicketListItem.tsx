import { Flex, Text } from "@chakra-ui/react"
import { UserAvatar } from "component/users/UserAvatar"
import { useTicketLink, useTicketsContext } from "context/tickets"
import { FC } from "react"
import { useQueryClient } from "react-query"
import { Link } from "react-router-dom"
import { FullTicket } from "type/ticket/ticket"
import { WithId } from "type/withId"
import { shortFileName } from "util/files"
import { truncateText } from "util/formatting"
import { formatTicketTime } from "util/ticketTime"

interface TicketListItemProps {
  fullTicket: WithId<FullTicket>
}

export const TicketListItem: FC<TicketListItemProps> = (props) => {
  const { fullTicket } = props

  const { openedTicketId } = useTicketsContext()
  const getTicketLink = useTicketLink()
  const queryClient = useQueryClient()

  const { order, opened_by, ...ticket } = fullTicket

  const isSelected = openedTicketId === ticket.id
  const marketplaceOrderId = order.order_id

  const attachment = ticket.attachments?.[0]
  const description = ticket.description
    ? truncateText(ticket.description)
    : attachment?.media_type.startsWith("image/")
      ? "Image"
      : attachment && shortFileName(attachment.filename)
  const { date, time } = formatTicketTime(ticket.opened_at)
  const isToday = date === formatTicketTime(new Date().toISOString()).date

  const handleClick = () => {
    queryClient.setQueryData(["ticket", ticket.id], fullTicket)
  }

  return (
    <Flex
      as={Link}
      to={getTicketLink(ticket.id)}
      aria-current={isSelected ? "page" : undefined}
      bgColor={isSelected ? "gray.200" : "white"}
      w="full"
      direction="row"
      alignItems="center"
      py={2}
      px={3}
      borderBottomWidth={1}
      gap={2}
      cursor="pointer"
      onClick={handleClick}
      _hover={isSelected ? undefined : { bgColor: "gray.50" }}
    >
      <Flex h="full" alignSelf="flex-start">
        <UserAvatar
          size="sm"
          bgColor={isSelected ? "white" : "gray.200"}
          user={opened_by}
        />
      </Flex>

      <Flex w="full" direction="column" justifyContent="space-between" gap={1}>
        <Flex
          w="full"
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          gap={2}
        >
          <Text fontWeight="bold">#{marketplaceOrderId}</Text>

          <Text
            fontSize="xs"
            color={isSelected ? "gray.600" : "gray"}
            whiteSpace="nowrap"
          >
            {isToday ? time : date}
          </Text>
        </Flex>

        <Text fontSize="sm" overflowWrap="anywhere">
          {description}
        </Text>
      </Flex>
    </Flex>
  )
}
