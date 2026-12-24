import { IconButton, Tooltip } from "@chakra-ui/react"
import { FC } from "react"
import { FiHelpCircle } from "react-icons/fi"
import { Link } from "react-router-dom"

interface GuideOpenBtnProps {
  guideNotionPageId: string
}

export const GuideOpenBtn: FC<GuideOpenBtnProps> = (props) => {
  const { guideNotionPageId } = props

  return (
    <Tooltip label="Read Guide">
      <IconButton
        as={Link}
        aria-label="Read Guide"
        size="sm"
        variant="ghost"
        isRound
        color="gray.500"
        fontSize="28px"
        top="2px"
        icon={<FiHelpCircle />}
        to={`/guide/${guideNotionPageId}`}
      />
    </Tooltip>
  )
}
