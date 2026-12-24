import {
  Button,
  Flex,
  IconButton,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Spinner,
  Text,
} from "@chakra-ui/react"
import { FC, MouseEvent, useState } from "react"
import { FiDownload } from "react-icons/fi"

interface ImageViewerProps {
  label: string
  downloadName?: string
  src?: string
  isError?: boolean
  onRetry?: () => void
  onClose: () => void
}

export const ImageViewer: FC<ImageViewerProps> = (props) => {
  const { label, downloadName = label, src, isError, onRetry, onClose } = props
  const [failed, setFailed] = useState(false)
  const closeOnBackground = (event: MouseEvent) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <Modal isOpen onClose={onClose} size="full">
      <ModalOverlay bg="rgba(13, 17, 26, 0.88)" backdropFilter="blur(10px)" />
      <ModalContent bg="transparent" shadow="none" h="100dvh" minH={0} my={0}>
        <ModalHeader
          color="white"
          fontSize="md"
          lineHeight="base"
          pr={28}
          flex="none"
          maxH="25dvh"
          overflowY="auto"
          overflowWrap="anywhere"
          whiteSpace="normal"
          onClick={closeOnBackground}
        >
          <span>{label}</span>
        </ModalHeader>
        <ModalCloseButton
          color="white"
          _focusVisible={{ boxShadow: "none", color: "teal.100" }}
          _hover={{ bg: "whiteAlpha.200" }}
        />
        {src && !isError && (
          <IconButton
            as="a"
            href={src}
            download={downloadName}
            aria-label="Download original"
            title="Download original"
            position="absolute"
            top={2}
            right={12}
            size="sm"
            variant="ghost"
            color="white"
            icon={<FiDownload size={18} />}
            _focusVisible={{ boxShadow: "none", color: "teal.100" }}
            _hover={{ bg: "whiteAlpha.200" }}
            _active={{ bg: "whiteAlpha.300" }}
          />
        )}
        <ModalBody
          display="flex"
          alignItems="center"
          justifyContent="center"
          minH={0}
          pb={5}
          cursor="zoom-out"
          onClick={closeOnBackground}
        >
          {isError || failed ? (
            <Flex direction="column" align="center" gap={4} cursor="auto">
              <Text color="white">Could not load image</Text>
              {onRetry && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setFailed(false)
                    onRetry()
                  }}
                >
                  Retry
                </Button>
              )}
            </Flex>
          ) : src ? (
            <Image
              src={src}
              alt={label}
              maxW="full"
              maxH="full"
              cursor="auto"
              bg="white"
              onError={() => setFailed(true)}
            />
          ) : (
            <Spinner color="white" />
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}
