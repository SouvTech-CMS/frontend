import { Box, Button, Tooltip } from "@chakra-ui/react"
import { FC } from "react"
import { FiCopy } from "react-icons/fi"
import { notify } from "util/toasts"

interface PersonalizationCopyButtonProps {
  text: string
  hasTicketComments: boolean
}

export const PersonalizationCopyButton: FC<PersonalizationCopyButtonProps> = (
  props,
) => {
  const { text, hasTicketComments } = props
  const hint = hasTicketComments
    ? "There may be changes to this order. Check the chat before copying."
    : "Copy personalization"

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      notify("Personalization copied", "success")
    } catch {
      notify("Could not copy. Select the text and copy it manually.", "error")
    }
  }

  return (
    <Tooltip label={hint} hasArrow placement="top">
      <Box
        display="flex"
        flexShrink={0}
        tabIndex={hasTicketComments ? 0 : undefined}
        aria-label={hasTicketComments ? hint : undefined}
        cursor={hasTicketComments ? "not-allowed" : undefined}
      >
        <Button
          size="sm"
          variant="link"
          color="bodyText"
          h={6}
          leftIcon={<FiCopy size={15} />}
          iconSpacing={1.5}
          aria-label="Copy personalization"
          isDisabled={hasTicketComments}
          pointerEvents={hasTicketComments ? "none" : undefined}
          onClick={copy}
        >
          Copy
        </Button>
      </Box>
    </Tooltip>
  )
}
