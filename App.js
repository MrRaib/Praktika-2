import { View, Text, Image, SafeAreaView, StyleSheet, Pressable, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from './components/subscribe';
import Skills from './components/skills';
import Avatar from './components/Avatar';
import Info from './components/Info';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Avatar /> 
        
        <Info />
        
        <Skills />

        <Button />
        
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  card: {
    marginHorizontal: 10,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    // Тень для iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    // Тень для Android
    elevation: 5,
  },
  
  
});
export default App;
