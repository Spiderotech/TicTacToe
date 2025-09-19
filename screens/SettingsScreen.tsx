import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Linking,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const SettingsScreen = () => {
  const navigation = useNavigation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('English');
  const { width, height } = useWindowDimensions();
 

  useFocusEffect(
    React.useCallback(() => {
      const loadTheme = async () => {
        const saved = await AsyncStorage.getItem('darkMode');
        setIsDarkMode(saved === 'true');
      };
      loadTheme();
    }, [])
  );

  const toggleTheme = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    await AsyncStorage.setItem('darkMode', newTheme.toString());
  };

  const handleLanguageChange = () => {
    const newLang = language === 'English' ? 'हिंदी' : 'English';
    setLanguage(newLang);
  };

  const openLink = (url) => Linking.openURL(url);

  const styles = createStyles(isDarkMode, width, height);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={isDarkMode ? '#fff' : '#222'} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 34 }} /> {/* Placeholder for spacing */}
      </View>

      {/* Center Content */}
      <View style={styles.centerContent}>
        <View style={styles.settingsBox}>
          <View style={styles.settingRow}>
            <Text style={styles.label}>Dark Mode</Text>
            <Switch value={isDarkMode} onValueChange={toggleTheme} />
          </View>
          <TouchableOpacity style={styles.settingRow} onPress={handleLanguageChange}>
            <Text style={styles.label}>Language</Text>
            <Text style={styles.value}>{language}</Text>
          </TouchableOpacity>
          <View style={styles.settingRow}>
            <Text style={styles.label}>Version</Text>
            <Text style={styles.value}>1.0.0</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};



const createStyles = (dark, width, height) => {
  const baseFont = Math.max(14, width * 0.04);
  const titleFont = Math.max(22, width * 0.07);
  const paddingH = Math.max(16, width * 0.05);
  const boxPadding = Math.max(20, width * 0.06);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: dark ? '#232c46' : '#f9f9f9',
      paddingHorizontal: paddingH,
    },
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: height * 0.04,
      marginBottom: height * 0.015,
      paddingHorizontal: paddingH,
    },
    iconButton: {
      backgroundColor: dark ? '#3E4F6B' : '#eee',
      padding: Math.max(8, width * 0.03),
      borderRadius: 12,
    },
    title: {
      fontSize: titleFont,
      fontWeight: 'bold',
      textAlign: 'center',
      color: dark ? '#fff' : '#222',
    },
    centerContent: {
      flex: 1,
      alignItems: 'center',
      marginTop: height * 0.03,
    },
    settingsBox: {
      backgroundColor: '#fff',
      borderRadius: 18,
      padding: boxPadding,
      width: '100%',
      maxWidth: 360,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
      marginBottom: height * 0.03,
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: Math.max(10, height * 0.015),
    },
    label: {
      fontSize: baseFont + 2,
      fontWeight: '500',
      color: dark ? '#232c46' : '#232c46',
    },
    value: {
      fontSize: baseFont,
      color: '#888',
      fontWeight: '500',
    },
  });
};


export default SettingsScreen;
