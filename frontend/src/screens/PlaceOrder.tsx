import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteStackParamList} from '../../App';
import {useAppSelector} from '../store';

const PlaceOrder = () => {
  const navigation = useNavigation<StackNavigationProp<RouteStackParamList>>();
  const lastOrderTotal = useAppSelector(state => state.cart.lastOrderTotal);

  return (
    <View className="flex-1 justify-center bg-background-100 px-5">
      <View className="rounded-[36px] bg-white px-6 py-9">
        <View className="h-24 w-24 items-center justify-center self-center rounded-full bg-[#FFF2F5]">
          <Text className="font-pbold text-3xl text-action">OK</Text>
        </View>
        <Text className="mt-7 text-center font-pbold text-3xl text-black-100">
          Order placed
        </Text>
        <Text className="mt-3 text-center font-pregular text-base leading-6 text-black-100/55">
          Your cash on delivery order has been received. Keep Rs{' '}
          {lastOrderTotal || 0} ready for the courier.
        </Text>

        <View className="mt-7 rounded-[26px] bg-background-100 px-5 py-4">
          <Text className="font-psemibold text-sm uppercase text-action">
            Payment
          </Text>
          <Text className="mt-1 font-pbold text-2xl text-black-100">
            Cash on delivery only
          </Text>
          <Text className="mt-1 font-pregular text-sm text-black-100/45">
            No online payment was collected.
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigation.navigate('HomeScreen', {screen: 'Home'})}
          className="mt-7 rounded-full bg-action py-5">
          <Text className="text-center font-pbold text-lg text-white">
            Continue shopping
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PlaceOrder;
