import { StyleSheet, Text, View } from 'react-native';
import Calendar from './components/Calendar'
import {getMonthData} from './components/Calendar/lib/api/calendar'
import {validateRange} from './components/Calendar/utils/validateRange'



export default function App() {

  return (
    <View style={styles.container}>
      <Calendar
      mode="range"
      yearsBefore={5}
      yearsAfter={15}
      getMonthData={getMonthData}
      validateRange={validateRange}
      onDateChange={(start, end) => {
        console.log("🗓️ Selected range:", start, "→", end);
      }}
    />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
