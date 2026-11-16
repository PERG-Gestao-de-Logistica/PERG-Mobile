import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Routes from './src/Routes';
import { Colors } from './src/constants/theme';

export default function App() {
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.fundoClaro }}>
        <StatusBar style='auto'/>
        <Routes />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}