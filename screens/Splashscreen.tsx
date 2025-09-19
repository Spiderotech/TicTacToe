import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const ticAnim = useRef(new Animated.Value(-100)).current;
  const tacAnim = useRef(new Animated.Value(100)).current;
  const toeAnim = useRef(new Animated.Value(-100)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loadDataAndNavigate = async () => {
      const saved = await AsyncStorage.getItem('darkMode');
      const exitFlag = await AsyncStorage.getItem('exitFlag');

      if (saved !== null) {
        setIsDarkMode(saved === 'true');
      }

      await AsyncStorage.removeItem('exitFlag');

      Animated.sequence([
        Animated.parallel([
          Animated.timing(ticAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(tacAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(toeAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();
      setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'ModeSelect' }],
      });
    }, 3000);
    };

    loadDataAndNavigate();
  }, []);

  const styles = createStyles(isDarkMode);

  const handlePlayPress = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'ModeSelect' }],
    });
  };

  const playAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Looping pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(playAnim, {
          toValue: 1.1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(playAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);


  const renderPatternIcons = () => {
    const iconSize = 32;
    const padding = 40;
    const rows = Math.ceil(height / padding);
    const cols = Math.ceil(width / padding);
    const icons = [];

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const isX = (row + col) % 2 === 0;
        icons.push(
          <MaterialCommunityIcons
            key={`${row}-${col}`}
            name={isX ? 'close-thick' : 'chart-donut'}
            size={iconSize}
            color="rgba(237, 227, 227, 0.1)"
            style={{
              position: 'absolute',
              top: row * padding,
              left: col * padding,
            }}
          />
        );
      }
    }
    return icons;
  };

  return (
    <View style={styles.container}>
      {/* Background Icons */}
      <View style={StyleSheet.absoluteFill}>
        {renderPatternIcons()}
      </View>

      {/* Foreground Content */}
      <View style={styles.titleWrapper}>
        <Animated.Text style={[styles.word, { transform: [{ translateY: ticAnim }], opacity: opacityAnim }]}>
          Tic
        </Animated.Text>
        <Animated.Text style={[styles.wave, { transform: [{ translateY: tacAnim }], opacity: opacityAnim }]}>
          ~
        </Animated.Text>
        <Animated.Text style={[styles.word, { transform: [{ translateY: toeAnim }], opacity: opacityAnim }]}>
          Tac
        </Animated.Text>
      </View>

      <View style={styles.logoRow}>
        <Text style={styles.bigTitle}>T</Text>
        <Animated.View style={{ transform: [{ scale: playAnim }] }}>
          <TouchableOpacity style={styles.playCircle} onPress={handlePlayPress}>
            <MaterialCommunityIcons
              name="close-thick"
              size={40}
              color="#46c3e9ff"
            />
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.bigTitle}>e</Text>
      </View>

      <Text style={styles.subText}>Welcome to TicTacToe!</Text>
    </View>
  );
}

const createStyles = (dark) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#7582ebff',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      overflow: 'hidden',
    },
    titleWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },
    word: {
      fontSize: 32,
      color: '#fff',
      fontWeight: 'bold',
      marginHorizontal: 6,
    },
    wave: {
      fontSize: 40,
      color: '#fff',
      marginHorizontal: 4,
      fontWeight: '600',
    },
    logoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    bigTitle: {
      fontSize: 88,
      color: '#fff',
      fontWeight: 'bold',
    },
    playCircle: {
      width: 88,
      height: 88,
      backgroundColor: '#eb7f0cff',
      borderRadius: 44,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 6,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 6,
      borderColor: '#FFFFFF', // White border
      borderWidth: 10,          // Adjust thickness as needed
    },

    playTriangle: {
      width: 0,
      height: 0,
      borderLeftWidth: 18,
      borderTopWidth: 12,
      borderBottomWidth: 12,
      borderLeftColor: '#46c3e9ff',
      borderTopColor: 'transparent',
      borderBottomColor: 'transparent',
      marginLeft: 6,
    },
    subText: {
      fontSize: 16,
      color: '#ffffff',
      marginTop: 8,
      textAlign: 'center',
      fontWeight: '500',
    },
  });
