import { axiosClient } from "api/axiosClient"
import { ApiRequest } from "type/api/apiRequest"
import { ApiResponse } from "type/api/apiResponse"
import {
  TicketDraft,
  TicketMessageSend,
  TicketMessageWithSender,
} from "type/ticket/ticketMessage"
import { WithId } from "type/withId"
import { beautifyBody } from "util/apiRequestBody"

export const getMessagesByTicketId = async (
  ticketId: number,
  body: ApiRequest<WithId<TicketMessageWithSender>>,
): Promise<ApiResponse<WithId<TicketMessageWithSender>[]>> => {
  const { data: messagesList } = await axiosClient.post(
    `/tickets/${ticketId}/messages`,
    beautifyBody(body),
  )
  return messagesList
}

export const postTicketDraft = async <T>(
  url: string,
  field: "description" | "content",
  draft: TicketDraft,
): Promise<T> => {
  const { text, files, isImportant } = draft
  if (!files.length) {
    const { data } = await axiosClient.post<T>(url, {
      [field]: text.trim(),
      is_important: isImportant,
    })
    return data
  }

  const form = new FormData()
  form.append(field, text.trim())
  form.append("is_important", String(isImportant))
  files.forEach((file) => form.append("files", file))
  const { data } = await axiosClient.post<T>(`${url}/with_files`, form)
  return data
}

export const sendTicketMessage = async (body: TicketMessageSend) => {
  await postTicketDraft(
    `/tickets/${body.ticketId}/message_send`,
    "content",
    body,
  )
}

export const getTicketAttachment = async (
  id: number,
  size?: number,
  signal?: AbortSignal,
): Promise<Blob> => {
  const { data } = await axiosClient.get<Blob>(`/tickets/attachments/${id}`, {
    params: { size },
    responseType: "blob",
    signal,
  })
  return data
}
