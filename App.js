import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text } from 'react-native';

// 导入屏幕
// 用户端
import CustomerFetchScreen from './screens/user/CustomerFetchScreen';
import SendParcelScreen from './screens/user/SendParcelScreen';

// 骑手端
import RiderStoreScreen from './screens/rider/RiderStoreScreen';
import CourierStoreScreen from './screens/rider/CourierStoreScreen';

const Tab = createBottomTabNavigator();
const UserStack = createStackNavigator();
const RiderStack = createStackNavigator();

// 用户端导航栈
function UserNavigator() {
  return (
    <UserStack.Navigator>
      <UserStack.Screen 
        name="CustomerFetch" 
        component={CustomerFetchScreen} 
        options={{ headerShown: false }} 
      />
      <UserStack.Screen 
        name="SendParcel" 
        component={SendParcelScreen} 
        options={{ headerShown: false }} 
      />
    </UserStack.Navigator>
  );
}

// 骑手端导航栈
function RiderNavigator() {
  return (
    <RiderStack.Navigator>
      <RiderStack.Screen 
        name="RiderStore" 
        component={RiderStoreScreen} 
        options={{ headerShown: false }} 
      />
      <RiderStack.Screen 
        name="CourierStore" 
        component={CourierStoreScreen} 
        options={{ headerShown: false }} 
      />
    </RiderStack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#4ecdc4',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: {
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
          },
          headerShown: false,
        }}
      >
        <Tab.Screen 
          name="User" 
          component={UserNavigator} 
          options={{
            title: '用户端',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>👤</Text>
            ),
          }}
        />
        <Tab.Screen 
          name="Rider" 
          component={RiderNavigator} 
          options={{
            title: '骑手端',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>🏍️</Text>
            ),
          }}
        />
        <Tab.Screen 
          name="Operation" 
          component={OperationScreen} 
          options={{
            title: '运营端',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>🛠️</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// 运营端占位屏幕
function OperationScreen() {
  return (
    <>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
        <Text style={{ fontSize: 48, marginBottom: 20 }}>🛠️</Text>
        <Text style={{ fontSize: 18, color: '#333' }}>运营端功能开发中...</Text>
        <Text style={{ fontSize: 14, color: '#666', marginTop: 10 }}>敬请期待</Text>
      </View>
    </>
  );
}

// 补充View组件导入
import { View } from 'react-native';