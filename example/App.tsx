import React from 'react';
import { View, StyleSheet, Button } from 'react-native';
import { PropTest } from 'react-native-prop-test';

function App(): React.JSX.Element {
  const [isRed, setIsRed] = React.useState<boolean | undefined>(undefined);

  console.log('isRed', isRed);

  return (
    <View style={styles.container}>
      <PropTest isRed={isRed} style={styles.view} testID="prop-test" />
      <Button title="Set Red" onPress={() => setIsRed(true)} />
      <Button title="Set Black" onPress={() => setIsRed(false)} />
      <Button title="Clear Color" onPress={() => setIsRed(undefined)} />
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
  }
});

export default App;