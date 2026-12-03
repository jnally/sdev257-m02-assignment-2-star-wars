/* FilmsScreen.js: Fetch films info from https://www.swapi.tech/api/films for FilmsScreen of Star Wars app*/
import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import SearchBar from '../components/SearchBar';
import Swipeable from '../components/Swipeable';
import ItemModal from '../components/ItemModal';
import LazyImage from '../components/LazyImage';

export default function FilmsScreen() {
  const [data, setData] = useState([]);
  const [modalText, setModalText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  // Fetch data
  useEffect(() => {
    fetch('https://www.swapi.tech/api/films')
      .then((resp) => resp.json())
      .then((json) => {
        setData(json.result); // result instead of results >.<
      });
  }, []);

  // Show modal when an item is swiped
  function onSwipe(title) {
    return () => {
      setModalText(title);
      setModalVisible(true);
    };
  }

  // Render scrollable list of swipeable Star Wars films - now with search bar
  return (
    <View style={styles.container}>
      <LazyImage
        style={{ width: 200, height: 100 }}
        resizeMode="contain"
        source={require('../assets/FilmsScreen.png')}
      />
      <SearchBar />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {data.map((item) => (
          <Swipeable
            key={item.uid}
            name={item.properties.title}
            onSwipe={onSwipe(item.properties.title)}
          />
        ))}
      </ScrollView>
      <ItemModal
        visible={modalVisible}
        itemText={modalText}
        onPressClose={() => setModalVisible(false)}
        onRequestClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  scroll: {
    height: 1,
    alignSelf: 'stretch',
  },
  scrollContent: {
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  item: {
    margin: 5,
    padding: 5,
    fontSize: 18,
  },
});