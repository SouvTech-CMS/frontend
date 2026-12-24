const timeZone = "America/Chicago"
const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone,
  month: "2-digit",
  day: "2-digit",
  year: "numeric",
})
const timeFormat = new Intl.DateTimeFormat(undefined, {
  timeZone,
  hour: "2-digit",
  minute: "2-digit",
})

export const formatTicketTime = (timestamp: string) => {
  // NOTE: the API also returns UTC timestamps without a timezone suffix
  const hasZone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(timestamp)
  const instant = new Date(hasZone ? timestamp : `${timestamp}Z`)
  if (Number.isNaN(instant.getTime())) {
    return { date: "", time: "" }
  }

  return {
    date: dateFormat.format(instant),
    time: timeFormat.format(instant),
  }
}
