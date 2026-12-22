import { Divider, Flex, Text } from "@chakra-ui/react"
import { LoadingPage } from "component/page/LoadingPage"
import { TicketChatMessage } from "component/ticket/chat/TicketChatMessage"
import { TicketChatMessageInput } from "component/ticket/chat/TicketChatMessageInput"
import { useTicketsContext } from "context/tickets"
import { useUserPermissions } from "hook/useUserPermissions"
import { FC, Fragment, useEffect, useRef } from "react"
import { formatTicketTime } from "util/ticketTime"

interface TicketChatProps {
  isReadOnly?: boolean
}

export const TicketChat: FC<TicketChatProps> = (props) => {
  const { isReadOnly } = props
  const { canSendTicketMessages } = useUserPermissions()
  const { openedTicket, openedTicketMessages, isLoadingMessages } =
    useTicketsContext()
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      })
    }
  }, [openedTicket?.id, openedTicketMessages])

  if (!openedTicket) {
    return (
      <Flex h="full" w="full" justifyContent="center" alignItems="center">
        <Text fontSize="xl" color="hint">
          Select Ticket to see its messages
        </Text>
      </Flex>
    )
  }

  const messages = [
    {
      id: `initial-${openedTicket.id}`,
      ticket_id: openedTicket.id,
      content: openedTicket.description,
      sent_at: openedTicket.opened_at,
      sent_by: openedTicket.user_id,
      user: openedTicket.opened_by,
      is_important: openedTicket.is_important,
      attachments: openedTicket.attachments,
    },
    ...(openedTicketMessages || []),
  ]
  const times = messages.map((message) => formatTicketTime(message.sent_at))

  return (
    <Flex h="full" w="full" direction="column">
      <Flex
        ref={messagesContainerRef}
        flex={1}
        minH={0}
        w="full"
        direction="column"
        overflowY="auto"
        px={4}
        py={5}
        gap={3}
      >
        {isLoadingMessages && <LoadingPage />}
        {messages.map((message, index) => {
          const { date, time } = times[index]
          return (
            <Fragment key={message.id}>
              {date && date !== times[index - 1]?.date && (
                <Flex gap={2} align="center" mt={index ? 3 : 0} mb={3}>
                  <Divider borderColor="gray.400" />
                  <Text fontSize="xs" fontWeight="medium" color="gray.600">
                    {date}
                  </Text>
                  <Divider borderColor="gray.400" />
                </Flex>
              )}
              <TicketChatMessage
                messageWithSender={message}
                date={date}
                time={time}
              />
            </Fragment>
          )
        })}
      </Flex>

      {!isReadOnly && canSendTicketMessages && (
        <TicketChatMessageInput key={openedTicket.id} />
      )}
    </Flex>
  )
}
