import { Flex } from "@chakra-ui/react"
import {
  emptyTicketDraft,
  isTicketDraftEmpty,
  TicketMessageEditor,
} from "component/ticket/TicketMessageEditor"
import { useTicketsContext } from "context/tickets"
import { FC, useState } from "react"
import { useTicketMessageSendMutation } from "service/ticket/ticketMessage"

export const TicketChatMessageInput: FC = () => {
  const { openedTicketId, isLoadingMessages } = useTicketsContext()
  const [draft, setDraft] = useState(emptyTicketDraft)
  const mutation = useTicketMessageSendMutation()
  const isLoading = !!isLoadingMessages || mutation.isLoading

  const onSend = () => {
    if (!openedTicketId || isLoading || isTicketDraftEmpty(draft)) {
      return
    }
    mutation.mutate(
      { ticketId: openedTicketId, ...draft },
      { onSuccess: () => setDraft(emptyTicketDraft) },
    )
  }

  return (
    <Flex w="full" px={4} pt={2} pb={3} mt="auto">
      <TicketMessageEditor
        draft={draft}
        onChange={setDraft}
        isLoading={isLoading}
        onSend={onSend}
      />
    </Flex>
  )
}
