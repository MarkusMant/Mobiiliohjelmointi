import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View} from 'react-native';
import Laskuri from './laskuri';

export default function App(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Laskuri />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
