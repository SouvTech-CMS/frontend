import { Flex, Heading } from "@chakra-ui/react"
import { GuideOpenBtn } from "component/guide/GuideOpenBtn"
import { HeadingBtns } from "component/page/HeadingBtns"
import { PageGuideContext } from "context/pageGuide"
import { FC, useContext } from "react"

interface PageHeadingProps {
  title?: string
  isSearchHidden?: boolean
  isSearchDisabled?: boolean
}

export const PageHeading: FC<PageHeadingProps> = (props) => {
  const { title, isSearchHidden, isSearchDisabled } = props
  const guideNotionPageId = useContext(PageGuideContext)

  return (
    <Flex justifyContent="space-between" pb={5}>
      {/* Page Title */}
      <Flex alignItems="center" gap={2}>
        <Heading>{title}</Heading>
        {guideNotionPageId && (
          <GuideOpenBtn guideNotionPageId={guideNotionPageId} />
        )}
      </Flex>

      {/* Buttons List */}
      <HeadingBtns
        isSearchHidden={isSearchHidden}
        isSearchDisabled={isSearchDisabled}
      />
    </Flex>
  )
}
