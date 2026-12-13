import { useState } from 'react';
import { Pressable, StyleSheet, Text, View,ImageBackground } from 'react-native';

export default function App() {
  const [num, setNum] = useState("O destino se decide agora\n vamos ver o que os dados dizem.");

  function gerarNum() {
    setNum("O caos é inevitável.\n " + (Math.floor(Math.random() * 20) + 1));
  }

  return (
    <ImageBackground
      source={require('./fundo.jpg')}
      style={styles.fundo}
    >
    <View style={styles.fundo}>
      <Text style={styles.resp}>{num}</Text>

      <Pressable style={styles.botao} onPress={gerarNum}>
        <Text style={styles.txt_btn}>Rolar dado</Text>
      </Pressable>
    </View>
     </ImageBackground>
  );
}

const styles = StyleSheet.create({
   fundo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao: {
    backgroundColor: '#783e32',
    width: 150,
    height: 45,
    borderRadius: 20,
    justifyContent: 'center',
    marginTop: 15,
    alignItems: 'center'
  },
  resp: {
    fontSize: 20,
    textAlign: 'center',
  },
  txt_btn: {
    textAlign: 'center',
    color: '#fff',
  },
});
