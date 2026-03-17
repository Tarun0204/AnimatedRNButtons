import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Alert,
  ToastAndroid,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AnimatedButton from '../components/AnimatedButton';
import BottomSheet from '../components/BottomSheet';

const DemoScreen = () => {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [btn4Color, setBtn4Color] = useState('#dc3545');

  const openSheet = (text) => {
    setTitle(text);
    setVisible(true);
  };

  const showToast = (message) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert('Info', message);
    }
  };

  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const handleRandomColor = () => {
    const interval = setInterval(() => {
      setBtn4Color(getRandomColor());
    }, 300);

    setTimeout(() => {
      clearInterval(interval);
      setBtn4Color('#dc3545');
    }, 3500);
  };

  return (
    <LinearGradient
      colors={['#E3F2FD', '#BBDEFB', '#90CAF9']}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#E3F2FD" />

        <Text style={styles.heading}>Animated Buttons</Text>

        <View style={styles.buttonGroup}>
          <AnimatedButton
            label="Button 1"
            color="#0d6efd"
            onPress={() => openSheet('Primary Button')}
          />

          <AnimatedButton
            label="Button 2"
            color="#6c757d"
            onPress={() =>
              Alert.alert('Secondary', 'Button 2 pressed')
            }
          />

          <AnimatedButton
            label="Button 3"
            color="#198754"
            onPress={() => showToast('Success Button pressed')}
          />

          <AnimatedButton
            label="Button 4"
            color={btn4Color}
            onPress={handleRandomColor}
          />
        </View>
      </ScrollView>

      <BottomSheet visible={visible} title={title} onClose={() => setVisible(false)} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E1E2C',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttonGroup: {
    gap: 8,
  },
});

export default DemoScreen;