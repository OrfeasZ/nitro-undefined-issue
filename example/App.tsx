import React from 'react';
import { View, StyleSheet } from 'react-native';
import { PropTest } from 'react-native-prop-test';

function App(): React.JSX.Element {
  return (
    <View style={styles.container}>
        <PropTest isRed={true} style={styles.view} testID="prop-test" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  view: {
    width: 200,
    height: 200
  }});

export default App;