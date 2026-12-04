import React, { useState } from 'react';
import { StatusBar, Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Routes from './src/Routes';
import Splash from './src/components/Splash/Splash';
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
  const [splashVisivel, setSplashVisivel] = useState(true);

  if (fontsLoaded) {
    aplicarFonteGlobal();
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.fundoClaro }}>
        <StatusBar barStyle="dark-content" />
        {fontsLoaded && <Routes />}
      </SafeAreaView>
      {splashVisivel && (
        <Splash pronto={fontsLoaded} onFinish={() => setSplashVisivel(false)} />
      )}
    </SafeAreaProvider>
  );
}