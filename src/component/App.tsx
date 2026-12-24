import { ChakraProvider } from "@chakra-ui/react"
import { Global } from "@emotion/react"
import { AppRouter } from "component/AppRouter"
import { appTheme } from "theme"

export const App = () => {
  return (
    <ChakraProvider theme={appTheme}>
      <Global
        styles={{
          body: {
            "--chakra-shadows-outline":
              "inset 0 -2px 0 var(--chakra-colors-gray-500)",
          },
          'body :is(button, a[href], [role="button"], [role="tab"]):focus-visible':
            {
              outline: "none",
              textDecoration: "underline",
              "&:not([aria-label])": { boxShadow: "none" },
            },
        }}
      />
      <AppRouter />
    </ChakraProvider>
  )
}
