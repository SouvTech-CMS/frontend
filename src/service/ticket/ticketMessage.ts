import { queryClient } from "api/queryClient"
import { sendTicketMessage } from "api/ticket/ticketMessage"
import { AxiosError } from "axios"
import { useMutation } from "react-query"
import { notify } from "util/toasts"

export const notifyTicketError = (error: AxiosError<{ detail?: string }>) => {
  const detail = error.response?.data?.detail
  if (typeof detail === "string") {
    notify(detail, "error")
    return
  }
  notify(
    error.response?.status === 413
      ? "Attachments are too large. Try sending fewer files."
      : "Could not send this message. Please try again.",
    "error",
  )
}

export const useTicketMessageSendMutation = () => {
  return useMutation(sendTicketMessage, {
    onSuccess: (_, body) => {
      const ticketId = body.ticketId

      queryClient.invalidateQueries(["ticketMessages", ticketId])
    },
    onError: notifyTicketError,
  })
}
