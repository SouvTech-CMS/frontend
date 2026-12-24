import { Divider, Flex, Text } from "@chakra-ui/react"
import { SKUBadge } from "component/badge/SKUBadge"
import { MarketplaceGoodListingLink } from "component/good/MarketplaceGoodListingLink"
import { PersonalizationCopyButton } from "component/orderProcessing/PersonalizationCopyButton"
import { ProcessingStorageGood } from "component/orderProcessing/ProcessingStorageGood"
import { ToggleContainer } from "component/ToggleContainer"
import { decode } from "he"
import { FC } from "react"
import { GoodDetails, GoodWithDetailedStorageGoods } from "type/order/good"
import { WithId } from "type/withId"
import {
  parseEngravingInfoStr,
  PERSONALIZATION_PARAM,
} from "util/engravingInfo"
import { formatNumber } from "util/formatting"

interface ProcessingGoodProps {
  hasTicketComments: boolean
  goodsList: WithId<GoodWithDetailedStorageGoods>[]
  goodDetails: WithId<GoodDetails>
}

export const ProcessingGood: FC<ProcessingGoodProps> = (props) => {
  const { goodsList, goodDetails, hasTicketComments } = props

  const goodId = goodDetails.good_id
  const foundGood = goodsList?.find((good) => good.id === goodId)

  if (!foundGood) {
    return <></>
  }

  const { storage_goods, ...good } = foundGood
  const sku = good.uniquename

  const quantityForEngraving = goodDetails.quantity

  const { engravingInfo, goodListingParams } = parseEngravingInfoStr(
    goodDetails.engraving_info,
  )
  const engravingPersonalization = engravingInfo?.find(
    ([key]) => key === PERSONALIZATION_PARAM,
  )
  const personalization = decode(engravingPersonalization?.[1] ?? "")

  // Exclude personalization from engravingInfo for display
  const filteredEngravingInfo = engravingInfo?.filter(
    ([key]) => key !== PERSONALIZATION_PARAM,
  )

  const originalGoodSKU = goodListingParams?.OriginalSKU

  return (
    <>
      <Divider />

      <Flex w="full" direction="column" gap={2}>
        {/* Good Name & SKU */}
        <Flex w="full" direction="column" gap={1}>
          {/* Good SKU & Name with Link to Good Listing */}
          <MarketplaceGoodListingLink goodListingParams={goodListingParams}>
            <Flex
              w="full"
              direction="row"
              alignItems="center"
              flexWrap="wrap"
              gap={2}
            >
              <SKUBadge
                sku={originalGoodSKU || sku}
                size="lg"
                textTransform="none"
              />

              <Text fontWeight="bold">{good.name}</Text>
            </Flex>
          </MarketplaceGoodListingLink>

          {/* Quantity */}
          <Text fontWeight="semibold">
            Quantity: {formatNumber(quantityForEngraving)}
          </Text>

          {/* Storage Goods Toggle */}
          <ToggleContainer
            title="Required Storage Goods"
            fontSize="lg"
            fontWeight="medium"
          >
            <Flex direction="column" w="full" gap={2}>
              {storage_goods?.map((storageGoodDetails, index) => (
                <ProcessingStorageGood
                  key={index}
                  storageGoodDetails={storageGoodDetails}
                  goodDetails={goodDetails}
                />
              ))}
            </Flex>
          </ToggleContainer>
        </Flex>

        {/* Engraving Info */}
        <Flex w="full" direction="column" gap={2}>
          {filteredEngravingInfo?.map(([key, value], index) => (
            <Flex
              key={index}
              w="full"
              direction="row"
              alignItems="flex-start"
              flexWrap="wrap"
              gap={2}
            >
              <Text fontWeight="bold">{decode(key)}:</Text>

              <Text whiteSpace="pre-wrap">{decode(value)}</Text>
            </Flex>
          ))}

          {/* Engraving Personalization */}
          {engravingPersonalization && (
            <Flex w="full" direction="column" gap={1}>
              <Text fontWeight="bold">
                {decode(engravingPersonalization[0])}:
              </Text>
              <Flex
                w="full"
                align="flex-start"
                gap={3}
                bg="gray.50"
                borderWidth={1}
                borderColor="thinBorder"
                borderRadius="lg"
                p={3}
              >
                <Text
                  flex={1}
                  minW={0}
                  whiteSpace="pre-wrap"
                  overflowWrap="anywhere"
                  userSelect="text"
                >
                  {personalization}
                </Text>
                {personalization.trim() && (
                  <PersonalizationCopyButton
                    text={personalization}
                    hasTicketComments={hasTicketComments}
                  />
                )}
              </Flex>
            </Flex>
          )}
        </Flex>
      </Flex>
    </>
  )
}
