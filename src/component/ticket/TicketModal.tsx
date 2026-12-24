import {
  Button,
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@chakra-ui/react"
import { ModalBackgroundBlur } from "component/ModalBackgroundBlur"
import { OrderSelect } from "component/select/OrderSelect"
import {
  emptyTicketDraft,
  isTicketDraftEmpty,
  TicketMessageEditor,
} from "component/ticket/TicketMessageEditor"
import { useTicketLink } from "context/tickets"
import { FC, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useTicketCreateMutation } from "service/ticket/ticket"
import { ModalProps } from "type/modalProps"
import { Order } from "type/order/order"
import { WithId } from "type/withId"
import { notify } from "util/toasts"

interface TicketModalProps extends ModalProps {}

export const TicketModal: FC<TicketModalProps> = (props) => {
  const { isOpen, onClose } = props

  const getTicketLink = useTicketLink()
  const navigate = useNavigate()

  const [order, setOrder] = useState<WithId<Order>>()
  const [draft, setDraft] = useState(emptyTicketDraft)
  const orderId = order?.id
  const marketplaceOrderId = order?.order_id

  const ticketCreateMutation = useTicketCreateMutation()

  const isLoading = ticketCreateMutation.isLoading

  const isSaveBtnDisabled = isLoading || !orderId || isTicketDraftEmpty(draft)

  const handleCreate = () => {
    if (!orderId || isSaveBtnDisabled) {
      return
    }

    ticketCreateMutation.mutate(
      { orderId, ...draft },
      {
        onSuccess: (ticket) => {
          navigate(getTicketLink(ticket.id))
          notify(
            `Ticket for Order #${marketplaceOrderId} was created successfully`,
            "success",
          )
          onClose()
        },
      },
    )
  }

  useEffect(() => {
    setOrder(undefined)
    setDraft(emptyTicketDraft)
  }, [isOpen])

  return (
    <Modal
      size="lg"
      isOpen={isOpen}
      onClose={onClose}
      closeOnEsc={!isLoading}
      closeOnOverlayClick={!isLoading}
      scrollBehavior="inside"
      isCentered
    >
      <ModalBackgroundBlur />

      <ModalContent>
        <ModalHeader>New Ticket</ModalHeader>
        <ModalCloseButton isDisabled={isLoading} />

        <ModalBody>
          <Flex w="full" direction="column" gap={5}>
            {/* Order Select */}
            <OrderSelect
              selectedValue={order}
              onSelect={isLoading ? () => undefined : setOrder}
            />

            {/* Order Problem */}
            <TicketMessageEditor
              draft={draft}
              onChange={setDraft}
              isLoading={isLoading}
            />
          </Flex>
        </ModalBody>

        <ModalFooter>
          <Flex
            w="full"
            direction="row"
            justifyContent="flex-end"
            alignItems="center"
            gap={2}
          >
            <Button
              onClick={handleCreate}
              isDisabled={isSaveBtnDisabled}
              isLoading={isLoading}
            >
              Save
            </Button>

            <Button
              variant="secondary"
              onClick={onClose}
              isDisabled={isLoading}
            >
              Close
            </Button>
          </Flex>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
