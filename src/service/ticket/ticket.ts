import { queryClient } from "api/queryClient"
import { createTicket, updateTicket } from "api/ticket/ticket"
import { AxiosError } from "axios"
import { useMutation } from "react-query"
import { notifyTicketError } from "service/ticket/ticketMessage"
import { notifyApiError } from "util/toasts"

export const useTicketCreateMutation = () => {
  return useMutation(createTicket, {
    onSuccess: (ticket) => {
      queryClient.setQueryData(["ticket", ticket.id], ticket)
      queryClient.invalidateQueries("ticketsList")
      // NOTE: creating a ticket twice appends a message to the existing one
      queryClient.invalidateQueries(["ticketMessages", ticket.id])
    },
    onError: notifyTicketError,
  })
}

export const useTicketUpdateMutation = () => {
  return useMutation(updateTicket, {
    onSuccess: (_, ticket) => {
      queryClient.invalidateQueries(["ticket", ticket.id])
      queryClient.invalidateQueries("ticketsList")
    },
    onError: (error: AxiosError) => {
      notifyApiError(error)
    },
  })
}
