// NOTE: images and PDFs open in a new tab, other files are downloaded
const VIEWABLE_FILE_TYPES = ["image/", "application/pdf"]

export const createTemporaryFileUrl = (file: Blob) => {
  const url = URL.createObjectURL(file)
  // NOTE: the opened tab still reads the file, so revoke the URL later
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
  return url
}

export const openFile = (file: Blob, fileName: string) => {
  const link = document.createElement("a")
  link.href = createTemporaryFileUrl(file)

  const isViewable = VIEWABLE_FILE_TYPES.some((type) =>
    file.type.startsWith(type),
  )
  if (isViewable) {
    link.target = "_blank"
    link.rel = "noopener"
  } else {
    link.download = fileName
  }

  document.body.appendChild(link)
  link.click()
  link.remove()
}

export const shortFileName = (name: string) => {
  const dot = name.lastIndexOf(".")
  const extension = dot > 0 ? name.slice(dot) : ""
  const stem = Array.from(dot > 0 ? name.slice(0, dot) : name)
  if (stem.length <= 15) return name
  return `${stem.slice(0, 10).join("")}...${stem.slice(-5).join("")}${extension}`
}
