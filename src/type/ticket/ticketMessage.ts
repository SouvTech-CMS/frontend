import { User } from "type/user"
import { WithId } from "type/withId"

export type TicketAttachment = {
  filename: string
  size: number
  media_type: string
  has_preview: boolean
}

export type TicketMessageDetails = {
  is_important: boolean
  attachments: WithId<TicketAttachment>[]
}

export type TicketMessage = TicketMessageDetails & {
  ticket_id: number
  content: string
  sent_at: string
  sent_by: number
}

export type TicketMessageWithSender = TicketMessage & {
  user: WithId<User>
}

export type TicketDraft = {
  text: string
  files: File[]
  isImportant: boolean
}

export type TicketMessageSend = TicketDraft & {
  ticketId: number
}
