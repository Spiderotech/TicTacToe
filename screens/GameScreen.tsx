import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');


const GameScreen = ({ route, navigation }) => {
  const { boardSize, playerMode, userSide } = route.params;
  const aiSide = userSide === 'X' ? 'O' : 'X';
  const totalCells = boardSize * boardSize;

  const [board, setBoard] = useState(Array(totalCells).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [winningPattern, setWinningPattern] = useState([]);
  const [history, setHistory] = useState([]);
  const [isReplaying, setIsReplaying] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [isDarkMode, setIsDarkMode] = useState(false);
  const trophyAnim = useRef(new Animated.Value(0)).current;
  const styles = createStyles(isDarkMode);

  useFocusEffect(
    React.useCallback(() => {
      const fetchTheme = async () => {
        const saved = await AsyncStorage.getItem('darkMode');
        setIsDarkMode(saved === 'true');
      };
      fetchTheme();
    }, [])
  );

  useEffect(() => {
    if (playerMode === 'single') {
      setCurrentPlayer('X'); // always let user start
    }
  }, []);

  useEffect(() => {
    if (
      playerMode === 'single' &&
      currentPlayer === aiSide &&
      !winner &&
      !isReplaying
    ) {
      setTimeout(() => {
        makeBestMove([...board]);
      }, 300);
    }
  }, [currentPlayer, board, winner, isReplaying]);

  useEffect(() => {
    if (winner) {
      if (winner !== 'Tie') {
        setScores((prev) => ({ ...prev, [winner]: prev[winner] + 1 }));
      }
      Animated.sequence([
        Animated.timing(trophyAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(trophyAnim, {
          toValue: 0,
          duration: 600,
          delay: 1200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [winner]);

  const getWinPatterns = () => {
    const patterns = [];
    const lineSize = boardSize === 5 ? 4 : 3;

    for (let r = 0; r < boardSize; r++) {
      for (let c = 0; c <= boardSize - lineSize; c++) {
        let row = [];
        for (let k = 0; k < lineSize; k++) row.push(r * boardSize + c + k);
        patterns.push(row);
      }
    }
    for (let c = 0; c < boardSize; c++) {
      for (let r = 0; r <= boardSize - lineSize; r++) {
        let col = [];
        for (let k = 0; k < lineSize; k++) col.push((r + k) * boardSize + c);
        patterns.push(col);
      }
    }
    for (let r = 0; r <= boardSize - lineSize; r++) {
      for (let c = 0; c <= boardSize - lineSize; c++) {
        let d1 = [], d2 = [];
        for (let k = 0; k < lineSize; k++) {
          d1.push((r + k) * boardSize + (c + k));
          d2.push((r + k) * boardSize + (c + lineSize - 1 - k));
        }
        patterns.push(d1, d2);
      }
    }
    return patterns;
  };

  const checkWinner = (b) => {
    const patterns = getWinPatterns();
    for (let pattern of patterns) {
      const [first, ...rest] = pattern;
      if (b[first] && rest.every((i) => b[i] === b[first])) {
        return { winner: b[first], pattern };
      }
    }
    return b.every((cell) => cell) ? { winner: 'Tie', pattern: [] } : null;
  };

  const handlePress = (index) => {
    if (board[index] || winner || isReplaying) return;
    if (playerMode === 'single' && currentPlayer !== userSide) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setHistory([...history, { index, player: currentPlayer }]);

    const result = checkWinner(newBoard);
    setBoard(newBoard);

    if (result) {
      setWinningPattern(result.pattern || []);
      setWinner(result.winner);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const makeBestMove = (currentBoard) => {
    if (boardSize !== 3) return makeRandomMove(currentBoard);
    let bestScore = -Infinity;
    let move;

    currentBoard.forEach((cell, i) => {
      if (!cell) {
        const temp = [...currentBoard];
        temp[i] = aiSide;
        const score = minimax(temp, 0, false);
        if (score > bestScore) {
          bestScore = score;
          move = i;
        }
      }
    });

    if (move !== undefined) {
      const newBoard = [...currentBoard];
      newBoard[move] = aiSide;
      setHistory((prev) => [...prev, { index: move, player: aiSide }]);
      const result = checkWinner(newBoard);
      setBoard(newBoard);
      if (result) {
        setWinningPattern(result.pattern || []);
        setWinner(result.winner);
      } else {
        setCurrentPlayer(userSide);
      }
    }
  };

  const makeRandomMove = (b) => {
    const empty = b.map((v, i) => (!v ? i : null)).filter((v) => v !== null);
    if (!empty.length) return;
    const rand = empty[Math.floor(Math.random() * empty.length)];
    const newBoard = [...b];
    newBoard[rand] = aiSide;
    setHistory((prev) => [...prev, { index: rand, player: aiSide }]);
    const result = checkWinner(newBoard);
    setBoard(newBoard);
    if (result) {
      setWinningPattern(result.pattern || []);
      setWinner(result.winner);
    } else {
      setCurrentPlayer(userSide);
    }
  };

  const minimax = (b, depth, isMax) => {
    const result = checkWinner(b);
    if (result) {
      if (result.winner === aiSide) return 10 - depth;
      if (result.winner === userSide) return depth - 10;
      return 0;
    }
    if (isMax) {
      let maxEval = -Infinity;
      b.forEach((cell, i) => {
        if (!cell) {
          let newB = [...b];
          newB[i] = aiSide;
          maxEval = Math.max(maxEval, minimax(newB, depth + 1, false));
        }
      });
      return maxEval;
    } else {
      let minEval = Infinity;
      b.forEach((cell, i) => {
        if (!cell) {
          let newB = [...b];
          newB[i] = userSide;
          minEval = Math.min(minEval, minimax(newB, depth + 1, true));
        }
      });
      return minEval;
    }
  };

  const resetGame = () => {
    setBoard(Array(totalCells).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setWinningPattern([]);
    setHistory([]);
    setIsReplaying(false);
  };

  const replayGame = () => {
    setIsReplaying(true);
    setBoard(Array(totalCells).fill(null));
    setWinningPattern([]);
    let tempBoard = Array(totalCells).fill(null);
    history.forEach(({ index, player }, i) => {
      setTimeout(() => {
        tempBoard[index] = player;
        setBoard([...tempBoard]);
        if (i === history.length - 1) {
          const result = checkWinner(tempBoard);
          setWinner(result.winner);
          setWinningPattern(result.pattern || []);
          setIsReplaying(false);
        }
      }, i * 700);
    });
  };

  const { width: screenWidth } = useWindowDimensions();
  const cellSize = (screenWidth * 0.83 - (boardSize * 8)) / boardSize;

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.replace('ModeSelect')} style={styles.iconButton}>
          <MaterialCommunityIcons name="home-outline" size={24} color={isDarkMode ? '#fff' : '#222'} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.iconButton}>
          <Feather name="settings" size={24} color={isDarkMode ? '#fff' : '#222'} />
        </TouchableOpacity>
      </View>

      {/* Score Section */}
      <View style={styles.scoreRow}>
        <View style={styles.scoreCard}>

          <View style={styles.scoreIconRow}>
            <MaterialCommunityIcons
              name={userSide === 'X' ? 'close-thick' : 'chart-donut'}
              size={32}
              color={userSide === 'X'
                ? (isDarkMode ? '#46c3e9ff' : '#0abaefff')
                : (isDarkMode ? '#d88022ff' : '#eb7f0cff')}
              style={{ marginBottom: 4 }}
            />

            <Text style={styles.scoreLabel}> {playerMode === 'single' ? 'You:' : 'Player A:'}</Text>
            <Text style={styles.scoreValue}>{userSide === 'O' ? scores.O : scores.X}</Text>
          </View>

        </View>
        <View style={styles.scoreCard}>

          <View style={styles.scoreIconRow}>
            <MaterialCommunityIcons
              name={aiSide === 'X' ? 'close-thick' : 'chart-donut'}
              size={32}
              color={aiSide === 'X'
                ? (isDarkMode ? '#46c3e9ff' : '#0abaefff')
                : (isDarkMode ? '#d88022ff' : '#eb7f0cff')}
              style={{ marginBottom: 4 }}
            />

            <Text style={styles.scoreLabel}> {playerMode === 'single' ? 'Bot:' : 'Player B:'}</Text>
            <Text style={styles.scoreValue}>{aiSide === 'O' ? scores.O : scores.X}</Text>
          </View>

        </View>
      </View>



      {/* Turn Text */}
      {/* Turn Text */}
      {!winner && (
        <Text style={{
          fontSize: 22,
          fontWeight: 'bold',
          color: isDarkMode ? '#fff' : '#232c46',
          textAlign: 'center',
          marginBottom: 18,
        }}>
          {playerMode === 'single'
            ? (currentPlayer === userSide
              ? 'Your Turn'
              : "Bot's Turn")
            : `Player ${currentPlayer === 'X' ? 'A' : 'B'}'s Turn`
          }
        </Text>
      )}

      {/* Winning Text */}
      {winner && (
        <>
          <Text style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: winner === 'Tie'
              ? '#f7b731'
              : winner === 'X'
                ? '#2ecc40'
                : winner === 'O'
                  ? '#eb3b5a'
                  : isDarkMode ? '#fff' : '#232c46',
            textAlign: 'center',
            marginBottom: 4,
          }}>
            {winner === 'Tie'
              ? "It's a draw!"
              : playerMode === 'single'
                ? (winner === userSide
                  ? "You win!"
                  : "You lose!")
                : (winner === 'X'
                  ? "Player A wins!"
                  : "Player B wins!")
            }
          </Text>
          <Text style={{
            fontSize: 16,
            fontWeight: '500',
            color: winner === 'Tie'
              ? '#f7b731'
              : winner === 'X'
                ? '#2ecc40'
                : winner === 'O'
                  ? '#eb3b5a'
                  : isDarkMode ? '#fff' : '#232c46',
            textAlign: 'center',
            marginBottom: 24,
          }}>
            {winner === 'Tie'
              ? "Try again!"
              : playerMode === 'single'
                ? (winner === userSide
                  ? "Congratulations!"
                  : "Good luck next time")
                : (winner === 'X'
                  ? "Congratulations Player A!"
                  : "Congratulations Player B!")
            }
          </Text>
        </>
      )}


      {/* Game Board */}
      {/* Game Board */}
      <View style={[styles.board, { width: screenWidth - 30 }]}>
        {board.map((cell, i) => {
          const isWinningCell = winner && winningPattern.includes(i);
          return (
            <TouchableOpacity
              key={i}
              onPress={() => handlePress(i)}
              style={[
                styles.cell,
                {
                  width: cellSize,
                  height: cellSize,
                  margin: boardSize === 3 ? 6 : 4,
                },
                isWinningCell && styles.winningCell,
              ]}
              activeOpacity={0.7}
              disabled={!!winner}
            >
              {cell === 'X' && (
                <MaterialCommunityIcons
                  name="close-thick"
                  size={48}
                  color={isWinningCell ? '#fff' : isDarkMode ? '#46c3e9ff' : '#0abaefff'}
                />
              )}
              {cell === 'O' && (
                <MaterialCommunityIcons
                  name="chart-donut"
                  size={48}
                  color={isWinningCell ? '#fff' : isDarkMode ? '#d88022ff' : '#eb7f0cff'}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>


      {/* Winner Actions */}
      {winner ? (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={resetGame}>
            <MaterialCommunityIcons name="refresh" size={20} color={isDarkMode ? '#fff' : '#3f3fff'} style={styles.icon} />
            <Text style={styles.actionText}>Play Again</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={replayGame}>
            <MaterialCommunityIcons name="play-circle-outline" size={20} color={isDarkMode ? '#fff' : '#3f3fff'} style={styles.icon} />
            <Text style={styles.actionText}>Replay Game</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={resetGame}>
            <MaterialCommunityIcons name="restart" size={20} color={isDarkMode ? '#fff' : '#3f3fff'} style={styles.icon} />
            <Text style={styles.actionText}>Restart Game</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('GameRules')}>
            <MaterialCommunityIcons name="book-open-page-variant" size={20} color={isDarkMode ? '#fff' : '#3f3fff'} style={styles.icon} />
            <Text style={styles.actionText}>Game Rules</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};



export default GameScreen;


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', alignItems: 'center', paddingBottom: 40 },
  header: {
    color: '#00e0ff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  turnText: {
    color: '#aaa',
    fontSize: 18,
    marginBottom: 20,
  },
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 10,
    borderWidth: 5,
    borderColor: '#00e0ff',
    backgroundColor: '#1e1e1e',
  },
  cell: {
    borderWidth: 2,
    borderColor: '#00e0ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  winningCell: {
    backgroundColor: '#00ff88',

  },
  actions: {
    marginTop: 30,
    gap: 15,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 15,
    justifyContent: 'center',
    marginBottom: 15,
  },

  actionButton: {
    backgroundColor: '#00e0ff',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  actionText: {
    fontWeight: 'bold',
    fontSize: 16,
   
  },
  scoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    width: '90%',
  },
  playerBlock: {
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 5,
    backgroundColor: "white"
  },
  avatar1: {
    width: 24,
    height: 24,

    marginBottom: 5,

  },
  playerName: {
    color: '#fff',
    fontSize: 14,
  },
  vsText: {
    color: '#00e0ff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scoreText: {
    fontSize: 18,
    color: '#00ff88',
    fontWeight: 'bold',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 80,
    marginBottom: 40,
  },
  icon: {
    color: '#fff',
    fontSize: 24,
  },

});
const createStyles = (dark) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: dark ? '#232c46' : '#F3F4F6',
    alignItems: 'center',
    paddingBottom: screenHeight * 0.05,
  },
  header: {
    color: dark ? '#00e0ff' : '#007acc',
    fontSize: screenWidth * 0.06,
    fontWeight: 'bold',
    marginBottom: screenHeight * 0.01,
  },
  turnText: {
    color: dark ? '#aaa' : '#444',
    fontSize: screenWidth * 0.045,
    marginBottom: screenHeight * 0.025,
  },
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: dark ? '#3E4F6B' : '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: dark ? '#000' : '#ccc',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    padding: screenWidth * 0.025,
    width: screenWidth * 0.9,
  },
  cell: {
    backgroundColor: dark ? '#232C46' : '#F3F4F6',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellText: {
    fontSize: screenWidth * 0.06,
    fontWeight: 'bold',
    color: dark ? '#ffffff' : '#003344',
  },
  winningCell: {
    backgroundColor: '#bfc7ff',
  },
  actions: {
    marginTop: screenHeight * 0.03,
    gap: 15,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 15,
    justifyContent: 'center',
    marginBottom: screenHeight * 0.02,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Ensure icon and text are centered together
    backgroundColor: '#bfc7ff',
    paddingVertical: screenHeight * 0.015,
    paddingHorizontal: screenWidth * 0.08,
    borderRadius: 16,
    width: '80%',
    maxWidth: 320,
    gap: 10,
  },
  icon: {
    marginRight: 10,
  },
  actionText: {
    fontSize: screenWidth * 0.045,
    fontWeight: '600',
    color: dark ? '#fff' : '#3f3fff',
  },

  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: screenHeight * 0.02,
  },
  scoreCard: {
    backgroundColor: dark ? '#2c3550' : '#f5f6fa',
    borderRadius: 16,
    paddingVertical: screenHeight * 0.018,
    paddingHorizontal: screenWidth * 0.05,
    width: '45%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  scoreLabel: {
    fontSize: screenWidth * 0.04,
    fontWeight: '700',
    color: dark ? '#fff' : '#232c46',
  },
  scoreValue: {
    fontSize: screenWidth * 0.05,
    fontWeight: '700',
    color: dark ? '#fff' : '#232c46',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: screenWidth * 0.06,
     marginTop: Math.max(16, screenWidth * 0.14),
    marginBottom: Math.max(8, screenWidth * 0.06),
  },
  iconButton: {
    backgroundColor: dark ? '#3E4F6B' : '#eee',
    padding: screenWidth * 0.03,
    borderRadius: 12,
  },
  icon: {
    color: dark ? '#fff' : '#007acc',
    fontSize: screenWidth * 0.06,
  },
});



