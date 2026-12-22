import { ActionMeta, Select, SingleValue } from "chakra-react-select"
import { compactSelectStyles } from "component/select/compactSelectStyles"
import { useUserContext } from "context/user"
import { FC } from "react"
import { SelectOption } from "type/selectOption"

interface ShopFilterProps {
  handleShopSelect: (
    newValue: SingleValue<SelectOption>,
    actionMeta: ActionMeta<SelectOption>,
  ) => void
  isFullWidth?: boolean
}

export const ShopFilter: FC<ShopFilterProps> = (props) => {
  const { handleShopSelect, isFullWidth } = props

  const { userShops, isLoadingCurrentUser } = useUserContext()

  return (
    <Select<SelectOption>
      chakraStyles={{
        ...(!isFullWidth && compactSelectStyles),
        clearIndicator: (provided) => ({ ...provided, marginRight: 0 }),
        dropdownIndicator: (provided, { hasValue }) => ({
          ...provided,
          marginLeft: hasValue ? 0 : provided.marginLeft,
        }),
      }}
      placeholder="All shops"
      options={userShops?.map((shop) => ({
        value: shop.id,
        label: shop.name,
      }))}
      isClearable
      useBasicStyles
      onChange={handleShopSelect}
      isLoading={isLoadingCurrentUser}
      isDisabled={isLoadingCurrentUser}
    />
  )
}
