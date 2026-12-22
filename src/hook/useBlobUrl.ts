import { useEffect, useState } from "react"

export const useBlobUrl = (blob?: Blob) => {
  const [resource, setResource] = useState<{ blob: Blob; url: string }>()

  useEffect(() => {
    if (!blob) {
      setResource(undefined)
      return
    }

    // NOTE: Keep SVGs in an image with an opaque origin, including local drafts.
    if (blob.type.split(";")[0] === "image/svg+xml") {
      const reader = new FileReader()
      reader.onload = () => setResource({ blob, url: String(reader.result) })
      reader.onerror = () => setResource({ blob, url: "data:," })
      reader.readAsDataURL(blob)
      return () => reader.abort()
    }

    const url = URL.createObjectURL(blob)
    setResource({ blob, url })
    return () => URL.revokeObjectURL(url)
  }, [blob])

  return resource?.blob === blob ? resource?.url : undefined
}
