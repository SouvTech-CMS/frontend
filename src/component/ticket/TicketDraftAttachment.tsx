import {
  Button,
  Flex,
  IconButton,
  Image,
  Text,
  useDisclosure,
} from "@chakra-ui/react"
import { ImageViewer } from "component/ImageViewer"
import { useBlobUrl } from "hook/useBlobUrl"
import { FC } from "react"
import { FiFile, FiImage, FiX } from "react-icons/fi"
import { openFile, shortFileName } from "util/files"

interface TicketDraftAttachmentProps {
  file: File
  isDisabled: boolean
  onRemove: () => void
}

export const TicketDraftAttachment: FC<TicketDraftAttachmentProps> = (
  props,
) => {
  const { file, isDisabled, onRemove } = props
  const isImage = /\.(jpe?g|jfif|png|gif|webp|svg)$/i.test(file.name)
  const isPdf = /\.pdf$/i.test(file.name)
  const src = useBlobUrl(isImage ? file : undefined)
  const { isOpen, onOpen, onClose } = useDisclosure()

  return (
    <Flex
      position="relative"
      flexShrink={0}
      maxW="full"
      align="center"
      bg="white"
      borderRadius="md"
      h={16}
    >
      {isImage ? (
        <Button
          type="button"
          variant="unstyled"
          boxSize={16}
          overflow="hidden"
          cursor="zoom-in"
          aria-label={`View ${file.name}`}
          onClick={onOpen}
        >
          <Image
            src={src}
            alt=""
            boxSize="full"
            objectFit="cover"
            fallback={<FiImage />}
          />
        </Button>
      ) : (
        <Button
          type="button"
          variant="unstyled"
          display="flex"
          alignItems="center"
          h="full"
          pl={3}
          pr={5}
          gap={2}
          minW={0}
          whiteSpace="normal"
          textAlign="left"
          fontWeight="normal"
          _hover={{ bg: "blackAlpha.100" }}
          aria-label={`${isPdf ? "View" : "Download"} ${file.name}`}
          onClick={() =>
            openFile(
              file.slice(
                0,
                file.size,
                isPdf ? "application/pdf" : "application/octet-stream",
              ),
              file.name,
            )
          }
        >
          <FiFile />
          <Text fontSize="sm" overflowWrap="anywhere" title={file.name}>
            {shortFileName(file.name)}
          </Text>
        </Button>
      )}
      <IconButton
        type="button"
        position="absolute"
        right={-1}
        top={-1}
        size="xs"
        isRound
        variant="outline"
        bg="white"
        _hover={{ bg: "gray.200" }}
        aria-label={`Remove ${file.name}`}
        icon={<FiX />}
        isDisabled={isDisabled}
        onClick={onRemove}
      />
      {isOpen && <ImageViewer label={file.name} src={src} onClose={onClose} />}
    </Flex>
  )
}
