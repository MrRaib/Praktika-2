import { View, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Avatar = () => {
  return (
    <View>
      <Image
        style={styles.ava}
        source={{
          uri: 'https://i.scdn.co/image/ab6761610000e5ebc83d5ddac0f9613356096da2'
        }}
      />
      <Pressable style={styles.boxBack}>
        <Ionicons name="arrow-back" size={40} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ava: {
    width: 200,
    height: 200,
    borderRadius: 50,
  },
  boxBack: {
    top: '40%',
    left: '-30%',
    position: 'absolute',
  },
});

export default Avatar;


