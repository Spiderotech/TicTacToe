import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  BackHandler,
  Platform,
  useWindowDimensions,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

const ModeSelectScreen = () => {
  const navigation = useNavigation();
  const { width, height } = useWindowDimensions();
  const [boardSize, setBoardSize] = useState<number | null>(3);
  const [playerMode, setPlayerMode] = useState<'single' | 'multi' | null>(null);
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

  useFocusEffect(
    React.useCallback(() => {
      const handleBackPress = () => {
        Alert.alert(
          'Exit Game',
          'Are you sure you want to exit the app?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Exit',
              onPress: async () => {
                await AsyncStorage.setItem('exitFlag', 'true');
                if (Platform.OS === 'android') {
                  BackHandler.exitApp();
                }
              },
            },
          ],
          { cancelable: true }
        );
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
      return () => subscription.remove();
    }, [])
  );

  const handleContinue = () => {
    if (boardSize && playerMode) {
      navigation.navigate('ChooseSide', { boardSize, playerMode });
    }
  };

  const themeStyles = createStyles(isDarkMode, width, height);

  return (
    <SafeAreaView style={themeStyles.container}>
      {/* Top Bar */}
      <View style={themeStyles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={themeStyles.iconButton}>
          <MaterialCommunityIcons name="arrow-left" size={Math.max(20, width * 0.06)} color={isDarkMode ? '#fff' : '#222'} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={themeStyles.iconButton}>
          <Feather name="settings" size={Math.max(20, width * 0.06)} color={isDarkMode ? '#fff' : '#222'} />
        </TouchableOpacity>
      </View>

      {/* Center Content */}
      <View style={themeStyles.centerContent}>
        <Image
          source={require('../assets/logo.png')}
          style={[themeStyles.logoImage, { width: width * 0.25, height: width * 0.25 }]}
        />

        <Text style={[themeStyles.title, { fontSize: Math.max(24, width * 0.07) }]}>Tic-Tac-Toe</Text>

        {/* Board Size */}
        <View style={themeStyles.row}>
          <TouchableOpacity
            style={[
              themeStyles.toggleButton,
              { paddingVertical: Math.max(24, height * 0.04), paddingHorizontal: Math.max(24, width * 0.08) },
              boardSize === 3 && themeStyles.activeToggle
            ]}
            onPress={() => setBoardSize(3)}
          >
            <Text style={[
              themeStyles.toggleText,
              { fontSize: Math.max(16, width * 0.045) },
              boardSize === 3 && themeStyles.activeToggleText
            ]}>3x3</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              themeStyles.toggleButton,
              { paddingVertical: Math.max(24, height * 0.04), paddingHorizontal: Math.max(24, width * 0.08) },
              boardSize === 5 && themeStyles.activeToggle
            ]}
            onPress={() => setBoardSize(5)}
          >
            <Text style={[
              themeStyles.toggleText,
              { fontSize: Math.max(16, width * 0.045) },
              boardSize === 5 && themeStyles.activeToggleText
            ]}>5x5</Text>
          </TouchableOpacity>
        </View>

        {/* Player Modes */}
        <TouchableOpacity
          style={[
            themeStyles.modeButton,
            { padding: Math.max(16, height * 0.025), maxWidth: width * 0.8 },
            playerMode === 'single' && themeStyles.selectedMode
          ]}
          onPress={() => setPlayerMode('single')}
        >
          <MaterialCommunityIcons name="account" size={Math.max(20, width * 0.06)} color={playerMode === 'single' ? '#fff' : '#222'} style={{ marginRight: 8 }} />
          <Text style={[
            themeStyles.modeButtonText,
            { fontSize: Math.max(16, width * 0.045) },
            playerMode === 'single' && { color: '#fff' }
          ]}>Single Player</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            themeStyles.modeButton,
            { padding: Math.max(16, height * 0.025), maxWidth: width * 0.8 },
            playerMode === 'multi' && themeStyles.selectedMode
          ]}
          onPress={() => setPlayerMode('multi')}
        >
          <MaterialCommunityIcons name="account-multiple" size={Math.max(20, width * 0.06)} color={playerMode === 'multi' ? '#fff' : '#222'} style={{ marginRight: 8 }} />
          <Text style={[
            themeStyles.modeButtonText,
            { fontSize: Math.max(16, width * 0.045) },
            playerMode === 'multi' && { color: '#fff' }
          ]}>Two Player</Text>
        </TouchableOpacity>
      </View>

      {/* Continue Button at Bottom */}
      <View style={themeStyles.bottomButtonContainer}>
        <TouchableOpacity
          style={[
            themeStyles.continueButton,
            { padding: Math.max(14, height * 0.022), maxWidth: width * 0.8 },
            !(boardSize && playerMode) && themeStyles.disabledButton,
          ]}
          onPress={handleContinue}
          disabled={!(boardSize && playerMode)}
        >
          <Text style={[
            themeStyles.continueText,
            { fontSize: Math.max(18, width * 0.05) }
          ]}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ModeSelectScreen;


// 🎨 Responsive Styles
const createStyles = (dark: boolean, width: number, height: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: dark ? '#232c46' : '#f9f9f9',
      paddingHorizontal: Math.max(12, width * 0.04),
    },
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: Math.max(8, height * 0.06),
      marginBottom: Math.max(8, height * 0.01),
      padding: Math.max(12, width * 0.01),
    },
    iconButton: {
      backgroundColor: dark ? '#3E4F6B' : '#eee',
      padding: Math.max(8, width * 0.025),
      borderRadius: 12,
    },
    centerContent: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoImage: {
      resizeMode: 'contain',
      marginBottom: Math.max(16, height * 0.02),
    },
    title: {
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: Math.max(20, height * 0.03),
      color: dark ? '#fff' : '#222',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: Math.max(16, height * 0.02),
    },
    toggleButton: {
      borderRadius: 14,
      backgroundColor: dark ? '#eee' : '#eee',
      marginHorizontal: Math.max(8, width * 0.02),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      flexDirection: 'row',
      justifyContent: 'center',
      elevation: 5,
    },
    toggleText: {
      fontWeight: '600',
      color: dark ? '#555' : '#555',
    },
    activeToggle: {
      backgroundColor: '#95a0f4ff',
    },
    activeToggleText: {
      color: '#fff',
    },
    modeButton: {
      backgroundColor: dark ? '#eee' : '#eee',
      borderRadius: 16,
      marginVertical: Math.max(6, height * 0.01),
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 5,
    },
    selectedMode: {
      backgroundColor: dark ? '#95a0f4ff' : '#95a0f4ff',
    },
    modeButtonText: {
      fontWeight: '500',
      color: dark ? '#222' : '#222',
    },
    bottomButtonContainer: {
      paddingVertical: Math.max(16, height * 0.02),
      alignItems: 'center',
      marginBottom: Math.max(32, height * 0.05),
    },
    continueButton: {
      backgroundColor: '#bfc7ff',
      borderRadius: 16,
      alignItems: 'center',
      width: '100%',
    },
    disabledButton: {
      opacity: 0.5,
    },
    continueText: {
      fontWeight: '600',
      color: dark ? '#3f3fff' : '#3f3fff',
    },
  });

