import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Button, Alert } from 'react-native'
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/types';

type GameScreenRouteProp = RouteProp<RootStackParamList, 'Game'>;
type GameScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Game'>;

interface GameScreenProps {
  route: GameScreenRouteProp;
  navigation: GameScreenNavigationProp;
}

interface Item {
  id: number;
  label: string;
}

const GameScreen: React.FC<GameScreenProps> = ({ route,  navigation}) => {
  const { itemId, isVsRobot } = route.params;
  const [buttons, setButtons] = useState<Item[]>([
    { id: 1, label: '' }, { id: 2, label: '' }, { id: 3, label: '' }, 
    { id: 4, label: '' }, { id: 5, label: '' }, { id: 6, label: '' }, 
    { id: 7, label: '' }, { id: 8, label: '' }, { id: 9, label: '' },
  ]);

  const updateButtonLabel = (index: number, newLabel: string) => {
    setButtons(prevButtons => {
      const updatedButtons = [...prevButtons];
      updatedButtons[index].label = newLabel;
      return updatedButtons;
    });
  }

  const checkWinCondition = (board: Item[], winningCondition = 3) => {
    // Check rows, columns, and diagonals for a win condition
    // check rows
    if (board[0].label === 'O' && board[0].label === board[1].label && board[1].label === board[2].label
      || board[3].label === 'O' && board[3].label === board[4].label && board[4].label === board[5].label
      || board[6].label === 'O' && board[6].label === board[7].label && board[7].label === board[8].label) {
      return 'O';
    } else if (board[0].label === 'X' && board[0].label === board[1].label && board[1].label === board[2].label
      || board[3].label === 'X' && board[3].label === board[4].label && board[4].label === board[5].label
      || board[6].label === 'X' && board[6].label === board[7].label && board[7].label === board[8].label) {
        return 'X';
    }
    // check columns
    else if (board[0].label === 'O' && board[0].label === board[3].label && board[3].label === board[6].label
      || board[1].label === 'O' && board[1].label === board[4].label && board[4].label === board[7].label 
      || board[2].label === 'O' && board[2].label === board[5].label && board[5].label === board[8].label) {
      return 'O';
    } else if (board[0].label === 'X' && board[0].label === board[3].label && board[3].label === board[6].label
      || board[1].label === 'X' && board[1].label === board[4].label && board[4].label === board[7].label 
      || board[2].label === 'X' && board[2].label === board[5].label && board[5].label === board[8].label) {
        return 'X';
    }
    // check diagonals
    else if (board[0].label === 'O' && board[0].label === board[4].label && board[4].label === board[8].label
      || board[2].label === 'O' && board[2].label === board[4].label && board[4].label === board[6].label) {
      return 'O';
    } else if (board[0].label === 'X' && board[0].label === board[4].label && board[4].label === board[8].label
      || board[2].label === 'X' && board[2].label === board[4].label && board[4].label === board[6].label) {
        return 'X';
    } else { 
      return null;
    }
  }

  const robotPlay = () => {
    const emptyIndices = buttons
      .map((btn, index) => (btn.label === '' ? index : -1))
      .filter(index => index !== -1); 
    if (emptyIndices.length === 0) return;
    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    updateButtonLabel(randomIndex, 'O');
  }

  const peoplePlay = (index: number) => {
    let step = 1;
    const emptyIndices = buttons
          .map((btn, index) => (btn.label ==='' ? index : -1))
          .filter(index => index !== -1);
    if (emptyIndices.length === 0) return;
    while (step <= 9) {
      if (step % 2 === 1) {
        updateButtonLabel(index, 'X');
      } else {
        updateButtonLabel(index, 'O');
      }
      step++;
    }
  }

  useEffect(() => {
    if (isVsRobot) {
      const lastMove = buttons.filter(btn => btn.label !== '').length;
      if (lastMove % 2 === 1) {
        robotPlay();
      }
      if (checkWinCondition(buttons) === 'X') {
        Alert.alert('Game Over', 'You wins!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      } else if (checkWinCondition(buttons) === 'O') {
        Alert.alert('Game Over', 'Robot wins!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      }
    }
  }, [buttons]);
  
  return (
    <View style={styles.totalContainer}>
      <Text style={styles.tilte}>{isVsRobot ? 'Play with Robot' : 'Play two people'}</Text>
      <View
        style={styles.boardContainer}
      >
        {
          buttons.length > 0 ?
          buttons.map((btn, index) => (
            <TouchableOpacity key={index} style={{...styles.itemBoard, backgroundColor: isVsRobot ? 'gray' : 'pink'}} onPress={()=>peoplePlay(index)}>
              <Text style={styles.buttonText}>{btn.label}</Text>
            </TouchableOpacity>
          )) : (
            <TouchableOpacity>
              <Text style={styles.buttonText}>Toggle Music</Text>
            </TouchableOpacity>
          )
        }
      </View>
      <View style={styles.operationContainer}>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
        <Button title="Refresh" onPress={() => navigation.goBack()} />
      </View>
    </View>
  )
}

export default GameScreen

const styles = StyleSheet.create({
  totalContainer: {
    flex: 1,
  },
  tilte: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  boardContainer: {
    flex: 1,
    margin: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  itemBoard: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1,
    padding: 10,
    width: 100,
    height: 100,
    borderRadius: 5,
    borderColor: 'white',
    borderWidth: 1,
  },
  buttonText: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
  operationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  }
})
