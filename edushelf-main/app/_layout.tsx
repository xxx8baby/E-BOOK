import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useFonts } from "expo-font"
import { useEffect } from "react"
import * as SplashScreen from "expo-splash-screen"
import "../global.css"

SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Geologica: require("../assets/fonts/Geologica-Regular.ttf"),
    "Geologica-Medium": require("../assets/fonts/Geologica-Medium.ttf"),
    "Geologica-Bold": require("../assets/fonts/Geologica-Bold.ttf"),
  })

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync()
    }
  }, [fontsLoaded])

  if (!fontsLoaded) {
    return null
  }

  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "EduShelf",
            headerStyle: { backgroundColor: "#15803d" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" },
          }}
        />
        <Stack.Screen
          name="book/[id]"
          options={{
            title: "Book Details",
            headerStyle: { backgroundColor: "#15803d" },
            headerTintColor: "#fff",
          }}
        />
        <Stack.Screen
          name="cart"
          options={{
            title: "Shopping Cart",
            headerStyle: { backgroundColor: "#15803d" },
            headerTintColor: "#fff",
          }}
        />
      </Stack>
    </>
  )
}
