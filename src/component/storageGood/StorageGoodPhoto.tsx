import { Button, Image, Spinner, useDisclosure } from "@chakra-ui/react"
import { getStorageGoodPhoto } from "api/storage/storageGood"
import { ImageViewer } from "component/ImageViewer"
import { useUserContext } from "context/user"
import { useBlobUrl } from "hook/useBlobUrl"
import { useIsVisible } from "hook/useIsVisible"
import { FC } from "react"
import { FiImage } from "react-icons/fi"
import { useQuery } from "react-query"
import { StorageGood } from "type/storage/storageGood"
import { WithId } from "type/withId"

interface StorageGoodPhotoProps {
  good: WithId<StorageGood>
  size?: number | "full" | "card"
}

export const StorageGoodPhoto: FC<StorageGoodPhotoProps> = (props) => {
  const { good } = props
  if (!good.photo_id) return null

  return <PhotoPreview key={good.photo_id} {...props} photoId={good.photo_id} />
}

const PhotoPreview: FC<StorageGoodPhotoProps & { photoId: string }> = (
  props,
) => {
  const { good, size = 10, photoId } = props
  const isCard = size === "card"
  const { userId } = useUserContext()
  const { ref, isVisible } = useIsVisible<HTMLButtonElement>()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const key = ["storageGoodPhoto", userId, good.id, photoId]
  const label = `${good.uniquename} · ${good.name}`
  const preview = useQuery(
    [...key, 160],
    ({ signal }) => getStorageGoodPhoto(good.id, photoId, 160, signal),
    { enabled: !!userId && isVisible, staleTime: Infinity, retry: 1 },
  )
  const thumbnailUrl = useBlobUrl(preview.data)

  return (
    <>
      <Button
        ref={ref}
        type="button"
        aria-label={`View photo of ${label}`}
        title={
          preview.isError ? "Preview unavailable. Open photo" : "View photo"
        }
        variant="unstyled"
        display="flex"
        flexShrink={0}
        w={isCard ? "112px" : size}
        maxW={isCard ? "32%" : undefined}
        h={isCard ? "auto" : size}
        minW={0}
        p={0}
        borderWidth={isCard ? 0 : 1}
        borderRadius={isCard ? 0 : undefined}
        borderColor="thinBorder"
        bg="white"
        overflow="hidden"
        cursor="zoom-in"
        _hover={{ borderColor: "blue.400" }}
        onClick={onOpen}
      >
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt=""
            position={isCard ? "absolute" : undefined}
            boxSize="full"
            objectFit="cover"
          />
        ) : preview.isLoading ? (
          <Spinner size="sm" />
        ) : (
          <FiImage />
        )}
      </Button>

      {isOpen && (
        <PhotoViewer
          id={good.id}
          photoId={photoId}
          label={label}
          onClose={onClose}
        />
      )}
    </>
  )
}

interface PhotoViewerProps {
  id: number
  photoId: string
  label: string
  onClose: () => void
}

const PhotoViewer: FC<PhotoViewerProps> = (props) => {
  const { id, photoId, label, onClose } = props
  const { userId } = useUserContext()
  const original = useQuery(
    ["storageGoodPhoto", userId, id, photoId, "original"],
    ({ signal }) => getStorageGoodPhoto(id, photoId, undefined, signal),
    { enabled: !!userId, cacheTime: 0, retry: 1 },
  )
  const originalUrl = useBlobUrl(original.data)

  return (
    <ImageViewer
      label={label}
      downloadName={`photo-${id}.${photoId.split(".").pop()}`}
      src={originalUrl}
      isError={original.isError}
      onRetry={() => original.refetch()}
      onClose={onClose}
    />
  )
}
