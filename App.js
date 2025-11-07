import React, { useState, useRef, useEffect } from 'react';
import { WebView } from 'react-native-webview';
import { StatusBar, StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";

export default function App() {
  const [urlHistory, setUrlHistory] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const webViewRef = useRef(null);

  const saveUrl = (url) => {
    setUrlHistory(prevHistory => {
      const newHistory = [...prevHistory.slice(0, currentIndex + 1), url];
      setCurrentIndex(newHistory.length - 1);
      return newHistory;
    });
  };

  const goBack = () => {
    console.log('Back button pressed. Current index:', currentIndex);
    if (currentIndex > 0) {
      setCurrentIndex(prevIndex => prevIndex - 1);
    } else {
      console.log('Returning to home screen');
      setUrlHistory([]);
      setCurrentIndex(-1);
    }
  };

  const handleNavigationStateChange = (navState) => {
    console.log('Navigation state changed:', navState);
    if (navState.url !== urlHistory[currentIndex] && !navState.loading) {
      saveUrl(navState.url);
    }
  };

  useEffect(() => {
    if (currentIndex >= 0 && webViewRef.current) {
      webViewRef.current.injectJavaScript(`
        window.location.href = "${urlHistory[currentIndex]}";
        true;
      `);
    }
  }, [currentIndex]);

  const renderWebView = () => {
    const currentUrl = urlHistory[currentIndex];
    return (
      <View style={styles.webViewContainer}>
        {currentIndex > 0 && (
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}
        <WebView 
          ref={webViewRef}
          source={{ uri: currentUrl }} 
          style={styles.webView}
          onNavigationStateChange={handleNavigationStateChange}
        />
      </View>
    );
  };

  const renderButtons = () => {
    return (
      <View style={styles.container}>
        <Image style={styles.image} source={require("./assets/logo1.png")} resizeMode="contain" />
        <StatusBar style="auto" />
        <View style={styles.buttonContainer}>
          <View style={styles.welcomeBox}>
            <Text style={styles.welcomeText}>Welcome to Syncx!</Text>
          </View>
          <TouchableOpacity
            style={styles.button}
            onPress={() => saveUrl('https://synchronizedsolutions.my.site.com/clients/s/login/')}
          >
            <Text style={styles.buttonText}>I'm a Client</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => saveUrl('https://synchronizedsolutions.my.site.com/agencies/s/login/')}
          >
            <Text style={styles.buttonText}>I'm an Agency</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => saveUrl('https://synchronizedsolutions.my.site.com/providers/s/login/')}
          >
            <Text style={styles.buttonText}>I'm a Provider</Text>
          </TouchableOpacity>
          <View style={styles.gradientBorder} />
        </View>
      </View>
    );
  };

  return urlHistory.length > 0 ? renderWebView() : renderButtons();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  webViewContainer: {
    flex: 1,
    backgroundColor: "#f5006b",
  },
  webView: {
    flex: 1,
    marginTop: 50, // Adjust to avoid the dynamic island
    marginBottom: 20, // Adjust to provide some margin at the bottom if needed
  },
  image: {
    width: '80%',
    height: undefined,
    aspectRatio: 1,
    marginBottom: 20,
  },
  buttonContainer: {
    width: "100%",
    maxWidth: 400,
    borderRadius: 12,
    padding: 2,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  button: {
    width: "100%",
    borderRadius: 25,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    backgroundColor: "#f5006b",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  welcomeBox: {
    width: "100%",
    borderRadius: 10,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#160c28",
    marginBottom: 10,
  },
  welcomeText: {
    color: "white",
    fontSize: 22,
  },
  gradientBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    background: 'linear-gradient(45deg, #ff0066, #ff99cc)',
    zIndex: -1,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
    backgroundColor: '#f5006b',
    padding: 10,
    borderRadius: 5,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
  },
});