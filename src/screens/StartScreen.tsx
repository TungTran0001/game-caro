import React from 'react'
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native'
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/types';

type StartScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Start'>;

interface StartScreenProps {
  navigation: StartScreenNavigationProp;
}

const StartScreen: React.FC<StartScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
        <View style={{ marginBottom: 50}}>
            <Text style={styles.textWelcome}>Welcome to game</Text>
        </View>
        <TouchableOpacity style={styles.buttonPlayRobot} onPress={() => navigation.navigate('Game', { itemId: 1, isVsRobot: true })}>
            <Text style={styles.buttonText}>Play with robot</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonPlayTwoPeople} onPress={() => navigation.navigate('Game', { itemId: 2, isVsRobot: false })}>
            <Text style={styles.buttonText}>Play two people</Text>
        </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    textWelcome: {
        fontSize: 30,
        fontWeight: 'bold',
    },
    buttonPlayRobot: {
      backgroundColor: 'rgba(0,0,0,0.5)',
      borderRadius: 6,
      width: 200,
      height: 50,
      marginBottom: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonPlayTwoPeople: {
      backgroundColor: 'pink',
      borderRadius: 6,
      width: 200,
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      color: 'white',
      fontSize: 18,
    }
})

export default StartScreen