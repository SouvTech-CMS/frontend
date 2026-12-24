import { Flex } from "@chakra-ui/react"
import { PageGuideContext } from "context/pageGuide"
import { FCC } from "type/fcc"
import { PageProps } from "type/page/page"

export const Page: FCC<PageProps> = (props) => {
  const { children, guideNotionPageId } = props

  return (
    <Flex h="full" w="full" direction="column" py={5} px={5} overflow="auto">
      <PageGuideContext.Provider value={guideNotionPageId?.trim()}>
        {children}
      </PageGuideContext.Provider>
    </Flex>
  )
}
