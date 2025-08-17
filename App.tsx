import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ManageExpense from './src/screen/ManageExpense';
import RecentExpense from './src/screen/RecentExpense';
import AllExpenses from './src/screen/AllExpenses';
import { GlobalStyles } from './constants/styles';
import { Ionicons } from "@expo/vector-icons"

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();


function ExpensesOverview() {
  return <BottomTabs.Navigator screenOptions={{
    headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
    headerTintColor: "white",
    tabBarStyle: { backgroundColor: GlobalStyles.colors.primary500 },
    tabBarActiveTintColor: GlobalStyles.colors.accent500
  }}>
    <BottomTabs.Screen name="RecentExpenses" component={RecentExpense}
      options={{
        title: "Recent Expenses",
        tabBarLabel: "Recent",
        tabBarIcon: ({ color, size }) => (
          <Ionicons name='hourglass' size={size} color={color} />
        )
      }}
    />
    <BottomTabs.Screen name="AllExpenses" component={AllExpenses}
      options={{
        title: "All Expenses",
        tabBarLabel: "All Recent",
        tabBarIcon: ({ color, size }) => (
          <Ionicons name='calendar' size={size} color={color} />
          //size e color sao passados pelo react navigation
        )
      }}
    />
  </BottomTabs.Navigator>
}

export default function App() {
  return (
    <>
      <StatusBar style='auto' />
      <NavigationContainer>
        <Stack.Navigator initialRouteName='ExpenseOverview'>
          <Stack.Screen name='ExpenseOverview' component={ExpensesOverview} options={{
            headerShown: false,
          }} />
          <Stack.Screen name='ManageExpense' component={ManageExpense} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({

});
