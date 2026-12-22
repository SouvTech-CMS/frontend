import { axiosClient } from "api/axiosClient"
import { postTicketDraft } from "api/ticket/ticketMessage"
import { ApiRequest } from "type/api/apiRequest"
import { ApiResponse } from "type/api/apiResponse"
import {
  FullTicket,
  Ticket,
  TicketCreate,
  TicketSearchFilter,
} from "type/ticket/ticket"
import { WithId } from "type/withId"
import { beautifyBody } from "util/apiRequestBody"

export const getAllTickets = async (
  body: ApiRequest<TicketSearchFilter>,
): Promise<ApiResponse<WithId<FullTicket>[]>> => {
  const { data: ticketsList } = await axiosClient.post(
    "/tickets",
    beautifyBody(body),
  )
  return ticketsList
}

// NOTE: the single-ticket GET omits the order and the sender of the first message.
export const getFullTicketById = async (id: number) => {
  const { result } = await getAllTickets({ limit: 1, searchFilter: { id } })
  return result.find((ticket) => ticket.id === id) ?? null
}

export const createTicket = async (
  body: TicketCreate,
): Promise<WithId<FullTicket>> => {
  return postTicketDraft(`/tickets/${body.orderId}`, "description", body)
}

export const updateTicket = async (body: WithId<Ticket>) => {
  await axiosClient.put("/tickets", body)
}
