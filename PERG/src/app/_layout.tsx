// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// // import {
// //   Montserrat_400Regular,
// //   Montserrat_600SemiBold,
// //   Montserrat_700Bold,
// //   useFonts
// // } from '@expo-google-fonts/montserrat';

// // import { AuthProvider } from '../contexts/authContext';

// export default function RootLayout() {

//     //   const [loaded] = useFonts({
//     //     Montserrat_400Regular,
//     //     Montserrat_600SemiBold,
//     //     Montserrat_700Bold,
//     //   });

//     //   if (!loaded) {
//     //     return null;
//     //   }

//     return (
//         <SafeAreaProvider>

//             {/* <AuthProvider> */}

//             <StatusBar style="dark" />

//             <Stack>

//                 <Stack.Screen
//                     name="Home/index"
//                     options={{
//                         title: "home",
//                         headerShown: false,
//                     }}
//                 />

//                 <Stack.Screen
//                     name="CardHome/CardHome"
//                     options={{
//                         title: "CardHome",
//                         headerShown: false,
//                     }}
//                 />

//                 {/* <Stack.Screen
//                     name="(tabs)"
//                     options={{
//                         headerShown: false,
//                     }}
//                 /> */}

//             </Stack>

//             {/* </AuthProvider> */}

//         </SafeAreaProvider>
//     );
// }