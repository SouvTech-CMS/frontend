import { ChakraStylesConfig } from "chakra-react-select"
import { SelectOption } from "type/selectOption"

export const compactSelectStyles: ChakraStylesConfig<SelectOption, false> = {
  container: (provided) => ({
    ...provided,
    width: "max-content",
    flexShrink: 0,
  }),
  control: (provided) => ({
    ...provided,
    flexWrap: "nowrap",
  }),
  valueContainer: (provided) => ({
    ...provided,
    flex: "1 0 auto",
    paddingRight: 0,
  }),
  singleValue: (provided) => ({
    ...provided,
    maxWidth: "none",
  }),
  menu: (provided) => ({
    ...provided,
    width: "max-content",
    minWidth: "100%",
  }),
}
