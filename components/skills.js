import {
  View,
  Text,
  StyleSheet,
} from 'react-native';


const Skills = () => {
  const skill = [ 'Skate.', 'Beatbox', 'Gorodki']

  return (
    <View style={styles.skills} >
      {skill.map((skill, index) =>
      <Text key={index} style={styles.skill}>
        {skill}
      </Text>)}
    </View>
  );
};

const styles = StyleSheet.create({
  skill: {
    color: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: '#885f01',
  },
  skills: {
    top: '1%',
    left: '1%',
    gap: 10,
    flexDirection: 'row',
  },
});

export default Skills;