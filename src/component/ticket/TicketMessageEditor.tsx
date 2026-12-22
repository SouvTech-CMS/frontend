import {
  Button,
  Checkbox,
  Flex,
  IconButton,
  Text,
  Textarea,
} from "@chakra-ui/react"
import { TicketDraftAttachment } from "component/ticket/TicketDraftAttachment"
import { FC, useRef } from "react"
import { FiPaperclip } from "react-icons/fi"
import { IoSend } from "react-icons/io5"
import { TicketDraft } from "type/ticket/ticketMessage"
import { notify } from "util/toasts"

const FILE_LIMIT = 10
const MAX_FILE_MB = 20

export const emptyTicketDraft: TicketDraft = {
  text: "",
  isImportant: false,
  files: [],
}

export const isTicketDraftEmpty = (draft: TicketDraft) =>
  !draft.text.trim() && !draft.files.length

interface TicketMessageEditorProps {
  draft: TicketDraft
  onChange: (draft: TicketDraft) => void
  isLoading: boolean
  onSend?: () => void
}

export const TicketMessageEditor: FC<TicketMessageEditorProps> = (props) => {
  const { draft, onChange, isLoading, onSend } = props
  const picker = useRef<HTMLInputElement>(null)
  const { files, text, isImportant } = draft

  const addFiles = (selected: File[]) => {
    if (files.length + selected.length > FILE_LIMIT) {
      notify(`Attach up to ${FILE_LIMIT} files per message`, "error")
      return
    }

    const invalid = selected.find(
      (file) => !file.size || file.size > MAX_FILE_MB * 1024 * 1024,
    )
    if (invalid) {
      notify(
        invalid.size
          ? `${invalid.name} exceeds the ${MAX_FILE_MB} MB limit`
          : `${invalid.name} is empty`,
        "error",
      )
      return
    }
    onChange({ ...draft, files: [...files, ...selected] })
  }

  return (
    <Flex w="full" direction="column" gap={1.5}>
      {files.length > 0 && (
        <Flex
          align="center"
          wrap="wrap"
          gap={2}
          maxH="min(152px, 22dvh)"
          overflowY="auto"
          pt={1}
          pr={1}
        >
          {files.map((file, index) => (
            <TicketDraftAttachment
              key={`${file.name}-${index}`}
              file={file}
              isDisabled={isLoading}
              onRemove={() =>
                onChange({
                  ...draft,
                  files: files.filter((_, i) => i !== index),
                })
              }
            />
          ))}
        </Flex>
      )}
      <Textarea
        bgColor="white"
        _dark={{ color: "bodyText", _placeholder: { color: "gray.500" } }}
        placeholder={
          onSend
            ? "Enter message"
            : "Provide some info about the Order or problem with it"
        }
        resize="none"
        value={text}
        isDisabled={isLoading}
        onChange={(event) => onChange({ ...draft, text: event.target.value })}
        onKeyDown={(event) => {
          if (
            onSend &&
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.nativeEvent.isComposing
          ) {
            event.preventDefault()
            if (!event.repeat && !isLoading && !isTicketDraftEmpty(draft)) {
              onSend()
            }
          }
        }}
      />

      <Flex gap={1.5} align="center" wrap="wrap">
        <input
          type="file"
          hidden
          multiple
          ref={picker}
          onChange={(event) => {
            addFiles(Array.from(event.target.files || []))
            event.target.value = ""
          }}
        />
        <Button
          variant="outline"
          bg="white"
          color="bodyText"
          _hover={{ bg: "blackAlpha.100" }}
          leftIcon={<FiPaperclip />}
          size="sm"
          title={`Up to ${FILE_LIMIT} files, ${MAX_FILE_MB} MB each`}
          isDisabled={isLoading || files.length >= FILE_LIMIT}
          onClick={() => picker.current?.click()}
        >
          Attach
        </Button>
        <Checkbox
          colorScheme="teal"
          h={8}
          px={3}
          borderRadius="md"
          borderWidth="1px"
          borderColor={isImportant ? "teal.400" : "gray.200"}
          bg={isImportant ? "teal.100" : "white"}
          color={isImportant ? "teal.800" : undefined}
          _hover={{ borderColor: "teal.400" }}
          isChecked={isImportant}
          isDisabled={isLoading}
          onChange={(event) =>
            onChange({ ...draft, isImportant: event.target.checked })
          }
          sx={{
            ".chakra-checkbox__control": { boxSize: "14px" },
            ".chakra-checkbox__control:not([data-checked])": {
              bg: "white",
              borderColor: "gray.400",
            },
            ".chakra-checkbox__control[data-checked]": {
              bg: "teal.100",
              color: "teal.800",
              borderColor: "teal.400",
            },
          }}
        >
          <Text as="span" fontSize="sm" fontWeight="semibold">
            Important
          </Text>
        </Checkbox>
        {onSend && (
          <IconButton
            ml="auto"
            size="sm"
            aria-label="send-ticket-message"
            icon={<IoSend size={18} />}
            onClick={onSend}
            isDisabled={isTicketDraftEmpty(draft)}
            isLoading={isLoading}
          />
        )}
      </Flex>
    </Flex>
  )
}
