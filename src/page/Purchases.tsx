import {
  Box,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
} from "@chakra-ui/react"
import { Container } from "component/Container"
import { Page } from "component/page/Page"
import { PageHeading } from "component/page/PageHeading"
import { NewPurchaseBtn } from "component/purchase/NewPurchaseBtn"
import { PurchasesTable } from "component/purchase/PurchasesTable"
import { NewPurchaseDeliveryBtn } from "component/purchaseDelivery/NewPurchaseDeliveryBtn"
import { PurchaseDeliveriesTable } from "component/purchaseDelivery/PurchaseDeliveriesTable"
import { PurchaseHistoryOpenBtn } from "component/purchaseHistory/PurchaseHistoryOpenBtn"
import { usePurchaseTabsContext } from "context/purchaseTabs"
import { useSearchContext } from "context/search"
import { PageProps } from "type/page/page"

const boards = [
  { AddButton: NewPurchaseBtn, Table: PurchasesTable },
  { AddButton: NewPurchaseDeliveryBtn, Table: PurchaseDeliveriesTable },
]

export const Purchases = (props: PageProps) => {
  const { guideNotionPageId } = props

  const { setQuery } = useSearchContext()
  const { tabIndex, setTabIndex } = usePurchaseTabsContext()

  const handleTabChange = (index: number) => {
    setQuery("")
    setTabIndex(index)
  }

  return (
    <Page guideNotionPageId={guideNotionPageId}>
      <PageHeading title="Purchases" />

      <Tabs
        index={tabIndex}
        onChange={handleTabChange}
        w="full"
        display="flex"
        flexDirection="column"
        flex={1}
        minH={0}
        size="lg"
        variant="enclosed-colored"
        isFitted
        isLazy
      >
        <TabList border="none" mb={0}>
          <Tab fontWeight="bold" border="none" borderRadius={20} mb={0}>
            Purchases
          </Tab>
          <Tab fontWeight="bold" border="none" borderRadius={20} mb={0}>
            Deliveries
          </Tab>
        </TabList>

        <TabPanels display="flex" flexDirection="column" flex={1} minH={0}>
          {boards.map(({ AddButton, Table }, index) => (
            <TabPanel
              key={index}
              display="flex"
              flexDirection="column"
              flex={1}
              minH={0}
              gap={4}
              pt={4}
              pb={0}
              _hidden={{ display: "none" }}
            >
              <Flex alignItems="center" gap={2}>
                <AddButton />
                <PurchaseHistoryOpenBtn />
              </Flex>

              <Container p={4} flex={1} minH={0}>
                <Box w="full" h="full" overflow="auto">
                  <Table />
                </Box>
              </Container>
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Page>
  )
}
