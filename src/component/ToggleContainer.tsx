import { Button, Center, Flex, TypographyProps } from "@chakra-ui/react"
import { CollapseBtn } from "component/CollapseBtn"
import { useState } from "react"
import { FiChevronDown, FiChevronUp } from "react-icons/fi"
import { FCC } from "type/fcc"

interface ToggleContainerProps {
  title: string | JSX.Element
  fontSize?: TypographyProps["fontSize"]
  fontWeight?: TypographyProps["fontWeight"]
  defaultExpanded?: boolean
  isDisabled?: boolean
}

export const ToggleContainer: FCC<ToggleContainerProps> = (props) => {
  const {
    title,
    fontSize,
    fontWeight,
    defaultExpanded = false,
    isDisabled,
    children,
  } = props

  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded)

  const isStringTitle = typeof title === "string"

  return (
    <Flex w="full" direction="column" gap={2}>
      {isStringTitle ? (
        <Button
          variant="ghost"
          size="sm"
          alignSelf="flex-start"
          maxW="full"
          h="auto"
          whiteSpace="normal"
          textAlign="left"
          pl={1.5}
          gap={1}
          color="inherit"
          fontSize={fontSize}
          fontWeight={fontWeight}
          _focusVisible={{ boxShadow: "none", textDecoration: "underline" }}
          aria-expanded={isExpanded}
          isDisabled={isDisabled}
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          <Center as="span" h={8} flexShrink={0} fontSize="xl">
            {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
          </Center>
          {title}
        </Button>
      ) : (
        <Flex alignItems="center" gap={1}>
          <CollapseBtn
            size="sm"
            isExpanded={isExpanded}
            setIsExpanded={setIsExpanded}
            isDisabled={isDisabled}
          />
          {title}
        </Flex>
      )}

      {/* Hideable Content */}
      {isExpanded && children}
    </Flex>
  )
}
