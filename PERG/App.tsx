import React from 'react';
import { StatusBar, Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Routes from './src/Routes';
import { Colors, Font, useAppFonts } from './src/constants/theme';

let fonteGlobalAplicada = false;

function aplicarFonteGlobal() {
  if (fonteGlobalAplicada) return;
  fonteGlobalAplicada = true;

  const TextAny = Text as any;
  const oldTextRender = TextAny.render;
  TextAny.render = function (...args: any[]) {
    const origin = oldTextRender.call(this, ...args);
    return React.cloneElement(origin, {
      style: [{ fontFamily: Font.texto }, origin.props.style],
    });
  };

  const TextInputAny = TextInput as any;
  const oldInputRender = TextInputAny.render;
  TextInputAny.render = function (...args: any[]) {
    const origin = oldInputRender.call(this, ...args);
    return React.cloneElement(origin, {
      style: [{ fontFamily: Font.texto }, origin.props.style],
    });
  };
}

export default function App() {
  const [fontsLoaded] = useAppFonts();

  if (!fontsLoaded) {
    return null;
  }

  aplicarFonteGlobal();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.fundoClaro }}>
        <StatusBar barStyle="dark-content" />
        <Routes />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}