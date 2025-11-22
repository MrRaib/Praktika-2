import { View, Text, Image, SafeAreaView, StyleSheet, Pressable } from 'react-native';

const Button = () => {
  return (
    <View>
        <Pressable style={styles.boxBtn}>
          <Text style={styles.textBtn}>Подписаться</Text>
        </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  boxBtn: {
    borderRadius: 5,
    paddingHorizontal: 125,
    paddingVertical: 7,
    marginTop: 15,
    backgroundColor: '#885f01',
  },
  textBtn: {
    color: '#ffffffde',
  },
});

export default Button;