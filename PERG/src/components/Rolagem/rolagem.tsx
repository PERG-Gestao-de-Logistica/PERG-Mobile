import { ReactNode } from "react";
import { KeyboardAvoidingView, ScrollView } from "react-native";

type Props = {
  ativo: boolean;        
  children: ReactNode;   
};

export default function Rolagem({ ativo, children }: Props) {
  
  if (!ativo) return <>{children}</>;

  return (
    
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}