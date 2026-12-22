import { Flex, Text } from "@chakra-ui/react"
import { generateDetailedReport } from "api/detailedReport/detailedReport"
import { Container } from "component/Container"
import { DetailedReportDownloadBtn } from "component/detailedReport/DetailedReportDownloadBtn"
import { DetailedReportFilters } from "component/detailedReport/DetailedReportFilters"
import { DetailedReportTable } from "component/detailedReport/DetailedReportTable"
import { LoadingPage } from "component/page/LoadingPage"
import { Page } from "component/page/Page"
import { PageHeading } from "component/page/PageHeading"
import { useShopFilter } from "hook/useShopFilter"
import { useEffect, useState } from "react"
import { useQuery } from "react-query"
import { DetailedReport } from "type/detailedReport/detailedReport"
import { PageProps } from "type/page/page"
import { getCurrentMonth, getCurrentYear } from "util/dates"

export const DetailedReports = (props: PageProps) => {
  const { guideNotionPageId } = props

  const { selectedShopId, handleShopSelect } = useShopFilter()

  const [selectedYear, setSelectedYear] = useState<number>(getCurrentYear())
  const [selectedMonth, setSelectedMonth] = useState<number>(getCurrentMonth())

  const isCanGenerateReport =
    !!selectedShopId && !!selectedYear && !!selectedMonth

  const {
    data: detailedReport,
    isLoading,
    refetch,
    // isRefetching,
  } = useQuery<DetailedReport>(
    ["detailedReport", selectedShopId],
    () =>
      generateDetailedReport({
        shop_id: selectedShopId,
        year: selectedYear,
        month: selectedMonth,
      }),
    {
      enabled: isCanGenerateReport,
    },
  )
  const goodsReports = detailedReport?.reports
  const isGoodsReportsExist = goodsReports !== undefined

  const isDetailedReportExist =
    detailedReport !== undefined && isGoodsReportsExist

  useEffect(() => {
    if (isCanGenerateReport) {
      refetch()
    }
  }, [
    refetch,
    selectedShopId,
    isCanGenerateReport,
    selectedYear,
    selectedMonth,
  ])

  return (
    <Page guideNotionPageId={guideNotionPageId}>
      <PageHeading title="Reports" isSearchHidden />

      <Container flex="1 0 auto">
        <Flex flex={1} w="full" direction="column" gap={5}>
          <DetailedReportFilters
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            handleShopSelect={handleShopSelect}
          />

          {!isDetailedReportExist && isLoading && <LoadingPage />}

          {isDetailedReportExist && !isLoading && (
            <>
              <DetailedReportTable goodsReports={goodsReports} />

              <Flex w="fulll" justifyContent="flex-end">
                <DetailedReportDownloadBtn
                  selectedShopId={selectedShopId}
                  selectedYear={selectedYear}
                  selectedMonth={selectedMonth}
                  isReportLoading={isLoading}
                />
              </Flex>
            </>
          )}

          {!isDetailedReportExist && !isLoading && (
            <Flex flex={1} justifyContent="center" alignItems="center">
              <Text fontSize="xl" fontWeight="medium" textAlign="center">
                Select year, month and shop to generate detailed report
              </Text>
            </Flex>
          )}
        </Flex>
      </Container>
    </Page>
  )
}
