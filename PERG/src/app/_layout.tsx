// src/app/_layout.tsx
import { Slot } from "expo-router";
import { useAppFonts } from "../constants/theme"; 

export default function RootLayout() {
  const [fontsLoaded] = useAppFonts(); 

  if (!fontsLoaded) return null; 

  return <Slot />; 
}