import { CloseButton, Flex, useColorMode } from "@chakra-ui/react"
import { RangeDatepicker } from "chakra-dayzed-datepicker"
import { useTableContext } from "context/table"
import { FC, useRef, useState } from "react"
import { OrderSearchFilter } from "type/order/order"
import { dateToDateAsString, stringToDate } from "util/formatting"

interface DatesFilterProps {
  isFullWidth?: boolean
}

export const DatesFilter: FC<DatesFilterProps> = (props) => {
  const { isFullWidth } = props
  const fieldRef = useRef<HTMLDivElement>(null)
  const { colorMode } = useColorMode()
  const isDark = colorMode === "dark"
  const calendarText = isDark ? "white" : "bodyText"

  const { searchFilter, setSearchFilter } = useTableContext<OrderSearchFilter>()

  const startDate = stringToDate(searchFilter?.start_date)
  const endDate = stringToDate(searchFilter?.end_date)
  const [pendingStart, setPendingStart] = useState<Date>()
  const selectedDates = pendingStart
    ? [pendingStart]
    : startDate && endDate
      ? [startDate, endDate]
      : []

  const isAnyDateSelected = selectedDates.length > 0

  const handleDatesChange = ([start, end]: Date[]) => {
    if (start && !end) {
      setPendingStart(start)
      return
    }

    setPendingStart(undefined)
    setSearchFilter(
      (previous) =>
        ({
          ...previous,
          start_date: start && dateToDateAsString(start),
          end_date: end && dateToDateAsString(end),
        }) as OrderSearchFilter,
    )
  }

  return (
    <Flex
      ref={fieldRef}
      position="relative"
      w={isFullWidth ? "full" : "fit-content"}
      minW="max-content"
      alignItems="center"
    >
      <RangeDatepicker
        selectedDates={selectedDates}
        onDateChange={handleDatesChange}
        propsConfigs={{
          triggerBtnProps: {
            w: "full",
            pr: isAnyDateSelected ? 10 : 4,
          },
          popoverCompProps: {
            popoverContentProps: {
              onAnimationComplete: (state) => {
                if (state === "exit") {
                  setPendingStart(undefined)
                  return
                }

                // On reopen the panel can still be hidden when Chakra moves focus.
                const field = fieldRef.current
                if (
                  state === "enter" &&
                  field?.querySelector('[aria-expanded="true"]') ===
                    document.activeElement
                ) {
                  field
                    ?.querySelector<HTMLButtonElement>('[role="dialog"] button')
                    ?.focus()
                }
              },
            },
          },
          calendarPanelProps: { contentProps: { borderWidth: 0, padding: 0 } },
          dateHeadingProps: { color: calendarText },
          weekdayLabelProps: { color: calendarText },
          dayOfMonthBtnProps: {
            defaultBtnProps: {
              color: calendarText,
              _hover: { bg: "gray.300", color: "bodyText" },
            },
            isInRangeBtnProps: {
              background: isDark ? "gray.600" : "gray.200",
            },
            selectedBtnProps: {
              background: isDark ? "blue.200" : "bodyText",
              color: isDark ? "bodyText" : "white",
              _hover: { bg: isDark ? "blue.100" : "blue.800" },
            },
          },
        }}
        configs={{
          dateFormat: "MM/dd/yyyy",
          monthsToDisplay: 1,
        }}
      />

      {isAnyDateSelected && (
        <CloseButton
          aria-label="Clear dates"
          position="absolute"
          right={1}
          size="md"
          onClick={() => handleDatesChange([])}
        />
      )}
    </Flex>
  )
}
