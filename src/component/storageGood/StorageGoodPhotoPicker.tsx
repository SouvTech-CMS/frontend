import { Box, Button, Flex, IconButton, Image, Text } from "@chakra-ui/react"
import { NoPermissionTooltip } from "component/NoPermissionTooltip"
import { StorageGoodPhoto } from "component/storageGood/StorageGoodPhoto"
import { useBlobUrl } from "hook/useBlobUrl"
import { useUserPermissions } from "hook/useUserPermissions"
import { ChangeEvent, FC, useRef } from "react"
import { FiImage, FiPlus, FiX } from "react-icons/fi"
import { StorageGood } from "type/storage/storageGood"
import { WithId } from "type/withId"
import { notify } from "util/toasts"

interface StorageGoodPhotoPickerProps {
  good?: WithId<StorageGood>
  file?: File
  onChange: (file?: File) => void
  isDisabled: boolean
  compact?: boolean
}

const formats = ["image/jpeg", "image/png", "image/webp", "image/gif"]

export const StorageGoodPhotoPicker: FC<StorageGoodPhotoPickerProps> = (
  props,
) => {
  const { good, file, onChange, isDisabled, compact } = props
  const { canEditStorage } = useUserPermissions()
  const inputRef = useRef<HTMLInputElement>(null)
  const localUrl = useBlobUrl(file)

  const selectFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0]
    event.target.value = ""
    if (!selected || !canEditStorage) return
    if (!formats.includes(selected.type)) {
      notify("Choose a JPEG, PNG, WebP or GIF photo", "error")
      return
    }
    if (!selected.size || selected.size > 20 * 1024 * 1024) {
      notify("Choose a non-empty photo up to 20 MB", "error")
      return
    }
    onChange(selected)
  }

  const hasPhoto = !!(file || good?.photo_id)
  const openPicker = () => inputRef.current?.click()
  const input = (
    <input
      type="file"
      ref={inputRef}
      hidden
      accept={formats.join(",")}
      disabled={isDisabled || !canEditStorage}
      onChange={selectFile}
    />
  )
  const preview = file ? (
    <Image
      src={localUrl}
      alt="Selected photo"
      boxSize="full"
      objectFit="cover"
      borderRadius="md"
      bg="white"
    />
  ) : (
    good && <StorageGoodPhoto good={good} size="full" />
  )

  if (compact) {
    return (
      <Flex
        direction="column"
        gap={2}
        w="120px"
        alignSelf="center"
        flexShrink={0}
        position="relative"
      >
        {input}
        {hasPhoto && <Box aspectRatio={1}>{preview}</Box>}
        <NoPermissionTooltip
          hasPermission={canEditStorage}
          action="edit photos"
          w="full"
        >
          {hasPhoto ? (
            <Button
              size="sm"
              variant="secondary"
              w="full"
              isDisabled={isDisabled || !canEditStorage}
              onClick={openPicker}
            >
              Replace
            </Button>
          ) : (
            <IconButton
              aria-label="Add photo"
              icon={<FiPlus size={28} />}
              variant="outline"
              border="2px dashed"
              borderColor="gray.300"
              color="gray.300"
              w="full"
              h="auto"
              aspectRatio={1}
              isDisabled={isDisabled || !canEditStorage}
              onClick={openPicker}
            />
          )}
        </NoPermissionTooltip>
        {file && (
          <IconButton
            aria-label="Discard selected photo"
            position="absolute"
            top={-1}
            right={-1}
            size="xs"
            isRound
            icon={<FiX />}
            isDisabled={isDisabled}
            onClick={() => onChange(undefined)}
          />
        )}
      </Flex>
    )
  }

  return (
    <Flex alignItems="center" gap={3} flexWrap="wrap">
      {hasPhoto && <Box boxSize={20}>{preview}</Box>}
      {input}
      <Flex direction="column" gap={1}>
        <NoPermissionTooltip
          hasPermission={canEditStorage}
          action="edit photos"
        >
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<FiImage />}
            isDisabled={isDisabled || !canEditStorage}
            onClick={openPicker}
          >
            {file
              ? "Choose another photo"
              : good?.photo_id
                ? "Replace photo"
                : "Add photo"}
          </Button>
        </NoPermissionTooltip>
        {canEditStorage && (
          <Text fontSize="xs" color="gray.600" maxW={52} isTruncated={!!file}>
            {file?.name ?? "JPEG, PNG, WebP or GIF · 20 MB max"}
          </Text>
        )}
      </Flex>
      {file && (
        <IconButton
          aria-label="Discard selected photo"
          variant="ghost"
          size="sm"
          icon={<FiX />}
          isDisabled={isDisabled}
          onClick={() => onChange(undefined)}
        />
      )}
    </Flex>
  )
}
