import { Badge, Flex, Text, Tooltip } from "@chakra-ui/react"
import { TicketChatAttachment } from "component/ticket/chat/TicketChatAttachment"
import { UserAvatar } from "component/users/UserAvatar"
import { useUserContext } from "context/user"
import { FC } from "react"
import { TicketMessageWithSender } from "type/ticket/ticketMessage"

interface TicketChatMessageProps {
  messageWithSender: TicketMessageWithSender
  date: string
  time: string
}

export const TicketChatMessage: FC<TicketChatMessageProps> = (props) => {
  const { messageWithSender, date, time } = props
  const { userId } = useUserContext()
  const { user, content, attachments, is_important } = messageWithSender
  const isCurrentUserSender = user.id === userId

  return (
    <Flex
      w="full"
      direction={isCurrentUserSender ? "row-reverse" : "row"}
      alignItems="flex-start"
      gap={2}
    >
      <UserAvatar size="sm" user={user} />

      <Flex
        flex="1 1 auto"
        minW={0}
        bgColor={is_important ? "teal.50" : "white"}
        borderLeft={is_important ? "4px solid" : undefined}
        borderColor="teal.400"
        direction="column"
        gap={1}
        px={3}
        py={2}
        borderRadius="md"
      >
        {is_important && (
          <Badge
            colorScheme="teal"
            alignSelf="flex-start"
            _dark={{ bg: "teal.100", color: "teal.800" }}
          >
            Important
          </Badge>
        )}
        {content && (
          <Text
            whiteSpace="pre-wrap"
            overflowWrap="anywhere"
            fontWeight={is_important ? "bold" : "normal"}
          >
            {content}
          </Text>
        )}
        {attachments?.map((attachment) => (
          <TicketChatAttachment key={attachment.id} attachment={attachment} />
        ))}
        {!content && !attachments?.length && (
          <Text fontSize="sm" fontStyle="italic">
            Attachment unavailable
          </Text>
        )}
        <Tooltip
          label={`${date} ${time} · Chicago`}
          placement="bottom-start"
          hasArrow
        >
          <Text
            as="time"
            dateTime={messageWithSender.sent_at}
            alignSelf="flex-end"
            ml={10}
            fontSize="xs"
            color="gray"
            whiteSpace="nowrap"
          >
            {time}
          </Text>
        </Tooltip>
      </Flex>
    </Flex>
  )
}
