import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
// import { Login } from './src/pages/login/Login';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeareaview}>

        {/* cor dos icones da barra da bateria e etc 
        e depois podemos trocar o fundo dessa barra*/}
        <StatusBar style='auto'/>
        <Text>Teste</Text>
        {/* <Login /> */}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  safeareaview: {
    flex: 1,
    backgroundColor: ""
  }
});
