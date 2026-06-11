import {View, Text, Image, TouchableOpacity, FlatList} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteStackParamList} from '../../App';
import {
  selectCartItems,
  selectCartSubtotal,
  useAppDispatch,
  useAppSelector,
} from '../store';
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '../store/cartSlice';

const DELIVERY_FEE = 180;

const CartTab = () => {
  const navigation = useNavigation<StackNavigationProp<RouteStackParamList>>();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const total = cartItems.length ? subtotal + DELIVERY_FEE : 0;

  const navigateToCheckout = () => {
    navigation.navigate('Checkout');
  };

  if (!cartItems.length) {
    return (
      <View className="flex-1 bg-background-100 px-5 pt-12">
        <Text className="font-pbold text-3xl text-black-100">Your cart</Text>
        <View className="mt-12 items-center rounded-[34px] bg-white px-6 py-10">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-[#FFF2F5]">
            <Text className="font-pbold text-5xl text-action">0</Text>
          </View>
          <Text className="mt-6 text-center font-pbold text-2xl text-black-100">
            No items yet
          </Text>
          <Text className="mt-2 text-center font-pregular text-base leading-6 text-black-100/50">
            Add a product from the home feed and it will appear here with quantity
            controls.
          </Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('HomeScreen', {screen: 'Home'})}
            className="mt-7 rounded-full bg-action px-7 py-4">
            <Text className="font-pbold text-white">Start shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background-100">
      <FlatList
        data={cartItems}
        keyExtractor={item => item.product._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{padding: 20, paddingBottom: 220}}
        ListHeaderComponent={
          <View className="mb-5">
            <Text className="font-pbold text-3xl text-black-100">Your cart</Text>
            <Text className="mt-1 font-pregular text-sm text-black-100/45">
              {cartItems.length} products ready for cash on delivery
            </Text>
          </View>
        }
        ItemSeparatorComponent={() => <View className="h-4" />}
        renderItem={({item}) => (
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() =>
              navigation.navigate('ProductDetails', {itemDetails: item.product})
            }
            className="flex-row overflow-hidden rounded-[28px] bg-white">
            <Image
              source={{uri: item.product.image[0]}}
              className="h-36 w-32"
              resizeMode="cover"
            />
            <View className="flex-1 px-4 py-4">
              <View className="flex-row items-start justify-between">
                <View className="flex-1 pr-2">
                  <Text
                    numberOfLines={1}
                    className="font-pbold text-lg text-black-100">
                    {item.product.title}
                  </Text>
                  <Text className="font-pmedium text-sm text-action">
                    {item.product.category}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => dispatch(removeFromCart(item.product._id))}
                  className="h-8 w-8 items-center justify-center rounded-full bg-[#FFF2F5]">
                  <Text className="font-pbold text-action">X</Text>
                </TouchableOpacity>
              </View>

              <Text className="mt-3 font-pbold text-xl text-black-100">
                Rs {item.product.price * item.quantity}
              </Text>

              <View className="mt-4 flex-row items-center justify-between">
                <View className="flex-row items-center rounded-full bg-background-100">
                  <TouchableOpacity
                    onPress={() => dispatch(decreaseQuantity(item.product._id))}
                    className="h-10 w-10 items-center justify-center rounded-full">
                    <Text className="font-pbold text-xl text-black-100">-</Text>
                  </TouchableOpacity>
                  <Text className="w-8 text-center font-pbold text-black-100">
                    {item.quantity}
                  </Text>
                  <TouchableOpacity
                    onPress={() => dispatch(increaseQuantity(item.product._id))}
                    className="h-10 w-10 items-center justify-center rounded-full bg-action">
                    <Text className="font-pbold text-xl text-white">+</Text>
                  </TouchableOpacity>
                </View>
                <Text className="font-pregular text-xs text-black-100/45">
                  COD only
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      <View className="absolute bottom-0 left-0 right-0 rounded-t-[34px] bg-white px-5 pb-7 pt-5">
        <View className="flex-row justify-between">
          <Text className="font-pregular text-base text-black-100/50">
            Subtotal
          </Text>
          <Text className="font-psemibold text-base text-black-100">
            Rs {subtotal}
          </Text>
        </View>
        <View className="mt-2 flex-row justify-between">
          <Text className="font-pregular text-base text-black-100/50">
            Delivery
          </Text>
          <Text className="font-psemibold text-base text-black-100">
            Rs {DELIVERY_FEE}
          </Text>
        </View>
        <View className="my-4 h-px bg-black-100/10" />
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="font-pregular text-sm text-black-100/45">
              Pay on delivery
            </Text>
            <Text className="font-pbold text-3xl text-black-100">Rs {total}</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={navigateToCheckout}
            className="rounded-full bg-action px-7 py-4">
            <Text className="font-pbold text-white">Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CartTab;
