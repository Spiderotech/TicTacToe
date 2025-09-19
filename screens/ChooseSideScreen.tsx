import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  useWindowDimensions,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

const ChooseSideScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { width, height } = useWindowDimensions();
  const { boardSize, playerMode } = route.params;
  const [selectedSide, setSelectedSide] = useState('X');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      const loadTheme = async () => {
        const saved = await AsyncStorage.getItem('darkMode');
        setIsDarkMode(saved === 'true');
      };
      loadTheme();
    }, [])
  );

  const styles = createStyles(isDarkMode, width, height);

  const handleStart = () => {
    navigation.navigate('Game', {
      boardSize,
      playerMode,
      userSide: selectedSide,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={isDarkMode ? '#fff' : '#222'} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.iconButton}>
          <Feather name="settings" size={24} color={isDarkMode ? '#fff' : '#222'} />
        </TouchableOpacity>
      </View>

      {/* Center Content */}
      <View style={styles.centerContent}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logoImage}
        />

        <Text style={styles.title}>Tic-Tac-Toe</Text>
        <Text style={styles.subtitle}>Choose Your Side</Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={[
              styles.bigToggleButton,
              selectedSide === 'X' && styles.activeToggle,
            ]}
            onPress={() => setSelectedSide('X')}
          >
            <MaterialCommunityIcons
              name="close-thick"
              size={74}
              color={selectedSide === 'X' ? '#fff' : '#46c3e9ff'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.bigToggleButton,
              selectedSide === 'O' && styles.activeToggle,
            ]}
            onPress={() => setSelectedSide('O')}
          >
            <MaterialCommunityIcons
              name="chart-donut"
              size={74}
              color={selectedSide === 'O' ? '#fff' : '#d88022ff'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Start Button at Bottom */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedSide && styles.disabledButton,
          ]}
          onPress={handleStart}
          disabled={!selectedSide}
        >
          <Text style={styles.continueText}>Start Game</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ChooseSideScreen;

// 🎨 Responsive Style Generator
const createStyles = (dark, width, height) => {
  const baseFont = Math.max(14, width * 0.04);
  const iconSize = Math.max(50, width * 0.18);
  const logoSize = Math.max(80, width * 0.25);
  const toggleSize = Math.max(100, width * 0.28);
  const topMargin = Math.max(20, height * 0.02);
  const buttonHeight = Math.max(40, height * 0.065);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: dark ? '#232c46' : '#f9f9f9',
      paddingHorizontal: Math.max(16, width * 0.05),
    },
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: Math.max(8, height * 0.06),
      marginBottom: Math.max(8, height * 0.01),
      paddingHorizontal: Math.max(12, width * 0.03),
    },
    iconButton: {
      backgroundColor: dark ? '#3E4F6B' : '#eee',
      padding: Math.max(10, width * 0.03),
      borderRadius: 12,
    },
    centerContent: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: Math.max(16, width * 0.05),
    },
    logoImage: {
      width: logoSize,
      height: logoSize,
      resizeMode: 'contain',
      marginBottom: Math.max(16, height * 0.03),
    },
    title: {
      fontSize: baseFont + 10,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: Math.max(20, height * 0.03),
      color: dark ? '#fff' : '#222',
    },
    subtitle: {
      fontSize: baseFont,
      color: dark ? '#fff' : '#222',
      marginBottom: Math.max(40, height * 0.05),
      textAlign: 'center',
      fontWeight: '500',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: Math.max(20, height * 0.02),
    },
    bigToggleButton: {
      width: toggleSize,
      height: toggleSize,
      borderRadius: toggleSize / 2,
      backgroundColor: '#eee',
      marginHorizontal: Math.max(8, width * 0.03),
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 1, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 5,
    },
    activeToggle: {
      backgroundColor: '#95a0f4ff',
    },
    bottomButtonContainer: {
      paddingVertical: Math.max(20, height * 0.03),
      alignItems: 'center',
       marginBottom: Math.max(32, height * 0.08),
    },
    continueButton: {
      backgroundColor: '#bfc7ff',
      height: buttonHeight,
      paddingHorizontal: 24,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      maxWidth: 340,
    },
    disabledButton: {
      opacity: 0.5,
    },
    continueText: {
      fontSize: baseFont + 2,
      fontWeight: '600',
      color: '#3f3fff',
    },
  });
};

