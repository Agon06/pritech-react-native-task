import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { AddTaskScreen } from "../screens/AddTaskScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { TaskDetailScreen } from "../screens/TaskDetailScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        header: () => null,
        headerShadowVisible: false,
        headerTitleStyle: {
          fontSize: 18
        },
        contentStyle: {
          backgroundColor: "#F8FAFC"
        }
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
    </Stack.Navigator>
  );
};
