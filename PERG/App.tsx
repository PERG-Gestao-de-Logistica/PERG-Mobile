
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from './src/app/Home';
import Rota from './src/app/Rota';
import Historico from './src/app/Historico';
import Perfil from './src/app/Perfil';

import Footer from '../PERG/src/components/Footer/Footer';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeareaview}>
        <StatusBar style="auto" />

        <NavigationContainer>
          <Tab.Navigator
            tabBar={(props) => <Footer {...props} />}
            screenOptions={{
              headerShown: false,
            }}
          >
            <Tab.Screen name="Início" component={Home} />
            <Tab.Screen name="Rota" component={Rota} />
            <Tab.Screen name="Histórico" component={Historico} />
            <Tab.Screen name="Perfil" component={Perfil} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeareaview: {
    flex: 1,
    backgroundColor: '#EFF5F9',
  },
});
