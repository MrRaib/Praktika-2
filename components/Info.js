import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  Pressable,
} from 'react-native';

const Info = () => {
  return (
    <View style={styles.textContainer}>
        <Text style={styles.name}>Ричард Джонатан</Text>
        <Text style={styles.title}>Senior Frontend Developer</Text>
        <Text style={styles.bio}>
        Люблю путешествия и кофе. Пою песни в стиле джаз. А так же обожаю лазанью и Grilled Cheese.
        </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    left: '24%'
  },
  title: {
    fontSize: 16,
    color: '#636363',
    marginBottom: 8,
    left: '27%'
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
});

export default Info;