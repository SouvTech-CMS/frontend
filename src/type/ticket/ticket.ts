import { TicketStatus } from "constant/ticketStatus"
import { Order } from "type/order/order"
import { TicketDraft, TicketMessageDetails } from "type/ticket/ticketMessage"
import { User } from "type/user"
import { WithId } from "type/withId"

export type TicketDecision = {
  text?: string
}

export type Ticket = TicketMessageDetails & {
  user_id: number
  order_id: number
  opened_at: string
  closed_at: string
  description: string
  decision?: TicketDecision
  status: TicketStatus
}

export type FullTicket = Ticket & {
  opened_by: WithId<User>
  order: WithId<Order>
}

export type TicketSearchFilter = Partial<Ticket> & {
  id?: number
  marketplace_order_id?: string
}

export type TicketCreate = TicketDraft & {
  orderId: number
}
