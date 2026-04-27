import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { JobProvider } from "./src/Context/JobContext";
import Home from "./src/Screens/Home";
import JobDetalis from "./src/Screens/JobDetalis";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <JobProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={Home} />

          <Stack.Screen name="JobDetalis" component={JobDetalis} />
        </Stack.Navigator>
      </NavigationContainer>
    </JobProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
