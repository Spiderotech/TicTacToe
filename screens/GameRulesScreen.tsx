import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, useWindowDimensions, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const GameRulesScreen = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const navigation = useNavigation();

    useFocusEffect(
        React.useCallback(() => {
            const loadTheme = async () => {
                const saved = await AsyncStorage.getItem('darkMode');
                setIsDarkMode(saved === 'true');
            };
            loadTheme();
        }, [])
    );
    const { width, height } = useWindowDimensions();
    const styles = createStyles(isDarkMode, width, height);
    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.topBar}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={isDarkMode ? '#fff' : '#222'} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.iconButton}>
                    <Feather name="settings" size={24} color={isDarkMode ? '#fff' : '#222'} />
                </TouchableOpacity>
            </View>
            <View style={styles.rulesSection}>
                <Text style={styles.title}>Game Rules</Text>
                <View style={styles.divider} />

                {/* WIN */}
                {/* WIN */}
                <View style={styles.ruleRow}>
                    <View style={styles.iconText}>
                        <Image source={require('../assets/color.png')} style={styles.ruleImage} />
                        <View>
                            <Text style={styles.ruleLabel}>WIN</Text>
                            <Text style={styles.ruleDesc}>Get 3 marks in a row,{"\n"}Player wins, game ends.</Text>
                        </View>
                    </View>
                    <View>
                        <Image
                            source={
                                isDarkMode
                                    ? require('../assets/winblack.png')
                                    : require('../assets/winlight.png')
                            }
                            style={styles.exampleImage}
                        />
                    </View>
                </View>
                <View style={styles.divider} />

                {/* DEFEAT */}
                <View style={styles.ruleRow}>
                    <View style={styles.iconText}>
                        <Image source={require('../assets/color2.png')} style={styles.ruleImage} />
                        <View>
                            <Text style={styles.ruleLabel}>DEFEAT</Text>
                            <Text style={styles.ruleDesc}>Opponent gets 3 in a row,{"\n"}Player loses, game ends.</Text>
                        </View>
                    </View>
                    <View>
                        <Image
                            source={
                                isDarkMode
                                    ? require('../assets/defeatblack.png')
                                    : require('../assets/defeatlight.png')
                            }
                            style={styles.exampleImage}
                        />
                    </View>
                </View>
                <View style={styles.divider} />

                {/* DRAW */}
                <View style={styles.ruleRow}>
                    <View style={styles.iconText}>
                        <Image source={require('../assets/greetings.png')} style={styles.ruleImage} />
                        <View>
                            <Text style={styles.ruleLabel}>DRAW</Text>
                            <Text style={styles.ruleDesc}>Board full, no 3 in a row,{"\n"}No winner, game ends.</Text>
                        </View>
                    </View>
                    <View>
                        <Image
                            source={
                                isDarkMode
                                    ? require('../assets/tieblack.png')
                                    : require('../assets/tielight.png')
                            }
                            style={styles.exampleImage}
                        />
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

const createStyles = (dark, width, height) => {
  const baseFont = Math.max(14, width * 0.04);
  const titleFont = Math.max(20, width * 0.065);
  const subtitleFont = Math.max(14, width * 0.04);
  const iconSize = Math.max(24, width * 0.07);
  const imageSize = Math.max(60, width * 0.18);
  const sectionPadding = Math.max(16, width * 0.05);
  const topMargin = Math.max(20, height * 0.02);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: dark ? '#232c46' : '#f9f9f9',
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
    rulesSection: {
      padding: sectionPadding,
      borderRadius: 18,
      backgroundColor: dark ? '#232c46' : '#f9f9f9',
      marginTop: height * 0.01,
      marginHorizontal: sectionPadding,
      marginBottom: height * 0.01,
    },
    title: {
      fontSize: titleFont,
      fontWeight: 'bold',
      color: dark ? '#fff' : '#232c46',
      marginBottom: height * 0.015,
      textAlign: 'left',
    },
    divider: {
      height: 2,
      backgroundColor: dark ? '#3E4F6B' : '#e0e0e0',
      marginVertical: height * 0.02,
      borderRadius: 2,
    },
    ruleRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: height * 0.015,
    },
    iconText: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      flex: 1,
    },
    ruleImage: {
      width: iconSize,
      height: iconSize,
      marginRight: width * 0.03,
      resizeMode: 'contain',
    },
    ruleLabel: {
      fontSize: baseFont + 2,
      fontWeight: 'bold',
      color: dark ? '#fff' : '#232c46',
      marginBottom: 2,
    },
    ruleDesc: {
      fontSize: subtitleFont,
      color: dark ? '#e0e0e0' : '#232c46',
      fontWeight: '500',
    },
    exampleImage: {
      width: imageSize,
      height: imageSize,
      marginLeft: width * 0.03,
      resizeMode: 'contain',
    },
  });
};


export default GameRulesScreen;


