import {
  Button,
  Flex,
  IconButton,
  Image,
  Text,
  useDisclosure,
} from "@chakra-ui/react"
import { getTicketAttachment } from "api/ticket/ticketMessage"
import { ImageViewer } from "component/ImageViewer"
import { useUserContext } from "context/user"
import { useBlobUrl } from "hook/useBlobUrl"
import { useIsVisible } from "hook/useIsVisible"
import { FC } from "react"
import { FiDownload, FiFile, FiImage } from "react-icons/fi"
import { useMutation, useQuery } from "react-query"
import { TicketAttachment } from "type/ticket/ticketMessage"
import { WithId } from "type/withId"
import { createTemporaryFileUrl, openFile, shortFileName } from "util/files"
import { formatNumber } from "util/formatting"
import { notify } from "util/toasts"

const THUMBNAIL_SIZE = 512

interface TicketChatAttachmentProps {
  attachment: WithId<TicketAttachment>
}

export const TicketChatAttachment: FC<TicketChatAttachmentProps> = (props) => {
  const { attachment } = props
  const { id, filename, size, has_preview, media_type } = attachment
  const { userId } = useUserContext()
  const { ref, isVisible } = useIsVisible<HTMLDivElement>()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const isSvg = media_type === "image/svg+xml"
  const canPreview = has_preview || isSvg
  const isPdf = media_type === "application/pdf"

  // NOTE: only raster images support server-side resizing.
  const previewSize = isSvg ? undefined : THUMBNAIL_SIZE
  const {
    data: thumbnail,
    isError,
    refetch,
  } = useQuery(
    ["ticketThumbnail", userId, id, previewSize],
    ({ signal }) => getTicketAttachment(id, previewSize, signal),
    {
      enabled: !!userId && canPreview && (isVisible || isOpen),
      staleTime: Infinity,
      retry: false,
    },
  )
  const thumbnailUrl = useBlobUrl(thumbnail)
  const download = useMutation(
    async () => {
      const file =
        isSvg && thumbnail ? thumbnail : await getTicketAttachment(id)
      // NOTE: force a download even for formats normally opened in a new tab
      openFile(file.slice(0, file.size, "application/octet-stream"), filename)
    },
    {
      onError: () => notify("Could not download the attachment", "error"),
    },
  )

  const openDocument = async () => {
    if (!isPdf) {
      download.mutate()
      return
    }

    // NOTE: open the tab during the click, before the authenticated request.
    const tab = window.open("about:blank", "_blank")
    if (!tab) {
      notify("Pop-up blocked. Downloading the PDF instead.", "error")
      download.mutate()
      return
    }
    tab.opener = null
    try {
      const file = await getTicketAttachment(id)
      if (tab.closed) return
      const pdf = file.slice(0, file.size, "application/pdf")
      tab.location.replace(createTemporaryFileUrl(pdf))
    } catch {
      tab.close()
      notify("Could not open the PDF", "error")
    }
  }

  return (
    <Flex
      ref={ref}
      position="relative"
      w="full"
      align="center"
      bg={canPreview ? undefined : "blackAlpha.50"}
      _hover={canPreview ? undefined : { bg: "blackAlpha.200" }}
      borderRadius="md"
    >
      <Button
        flex={1}
        minW={0}
        variant="unstyled"
        display="flex"
        alignItems="center"
        h="auto"
        p={canPreview ? 0 : 2}
        pr={canPreview ? 0 : 10}
        gap={2}
        justifyContent="flex-start"
        aria-label={`${canPreview || isPdf ? "View" : "Download"} ${filename}`}
        onClick={canPreview ? onOpen : openDocument}
        isDisabled={!canPreview && download.isLoading}
      >
        {canPreview ? (
          <Flex
            w="full"
            aspectRatio={1}
            align="center"
            justify="center"
            bg="blackAlpha.50"
            borderRadius="md"
            overflow="hidden"
            cursor="zoom-in"
          >
            {thumbnailUrl ? (
              <Image
                src={thumbnailUrl}
                alt=""
                boxSize="full"
                objectFit={isSvg ? "contain" : "cover"}
              />
            ) : (
              <FiImage />
            )}
          </Flex>
        ) : (
          <>
            <FiFile />
            <Flex direction="column" minW={0} align="start" gap={1}>
              <Text
                fontSize="sm"
                fontWeight="medium"
                whiteSpace="normal"
                overflowWrap="anywhere"
                textAlign="left"
                title={filename}
              >
                {shortFileName(filename)}
              </Text>
              <Text color="gray.600" fontSize="xs" fontWeight="normal">
                {formatNumber(Math.ceil(size / 1024))} KB
              </Text>
            </Flex>
          </>
        )}
      </Button>
      <IconButton
        aria-label={`Download original ${filename}`}
        title="Download original"
        variant="unstyled"
        display="flex"
        alignItems="center"
        justifyContent="center"
        position="absolute"
        right={canPreview ? 3 : 1}
        size="sm"
        isRound={canPreview}
        sx={
          canPreview
            ? {
                bottom: 3,
                minW: 7,
                boxSize: 7,
                bg: "blackAlpha.700",
                color: "white",
                _hover: { bg: "blackAlpha.800" },
                _active: { bg: "blackAlpha.900" },
              }
            : { _hover: { color: "teal.700" } }
        }
        icon={<FiDownload />}
        isLoading={download.isLoading}
        onClick={() => download.mutate()}
      />
      {isOpen &&
        (isSvg ? (
          <ImageViewer
            label={filename}
            src={thumbnailUrl}
            isError={isError}
            onRetry={() => refetch()}
            onClose={onClose}
          />
        ) : (
          <AttachmentPreview attachment={attachment} onClose={onClose} />
        ))}
    </Flex>
  )
}

const AttachmentPreview: FC<
  TicketChatAttachmentProps & { onClose: () => void }
> = (props) => {
  const { attachment, onClose } = props
  const { id, filename } = attachment
  const { userId } = useUserContext()
  const { data, isError } = useQuery(
    ["ticketOriginal", userId, id],
    ({ signal }) => getTicketAttachment(id, undefined, signal),
    { cacheTime: 0, retry: false },
  )
  const src = useBlobUrl(data)

  return (
    <ImageViewer
      label={filename}
      src={src}
      isError={isError}
      onClose={onClose}
    />
  )
}
