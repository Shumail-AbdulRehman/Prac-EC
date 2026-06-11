import {
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteStackParamList} from '../../App';
import {icons} from '../constants';
import {
  selectCartItems,
  selectCartSubtotal,
  useAppDispatch,
  useAppSelector,
} from '../store';
import {completeCashOrder} from '../store/cartSlice';

const DELIVERY_FEE = 180;

const CheckoutScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RouteStackParamList>>();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const total = cartItems.length ? subtotal + DELIVERY_FEE : 0;
  const [fullName, setFullName] = useState('Abdul Rehman');
  const [phone, setPhone] = useState('0300 0000000');
  const [address, setAddress] = useState('House 12, Main Market Road, Lahore');

  const placeOrder = () => {
    if (!cartItems.length) {
      Alert.alert('Cart is empty', 'Add products before placing an order.');
      navigation.navigate('HomeScreen', {screen: 'Home'});
      return;
    }

    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      Alert.alert('Missing details', 'Please enter name, phone and address.');
      return;
    }

    dispatch(completeCashOrder());
    navigation.navigate('PlaceOrder');
  };

  return (
    <ScrollView
      className="bg-background-100"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom: 28}}>
      <View className="px-5 pt-10">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="h-11 w-11 items-center justify-center rounded-full bg-white">
            <Image
              source={icons.next1}
              className="h-6 w-6 rotate-180"
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text className="font-pbold text-xl text-black-100">Checkout</Text>
          <View className="h-11 w-11" />
        </View>

        <View className="mt-7 rounded-[32px] bg-[#19171A] px-5 py-6">
          <Text className="font-psemibold text-sm uppercase text-white/55">
            Payment method
          </Text>
          <Text className="mt-2 font-pbold text-3xl text-white">
            Cash on delivery
          </Text>
          <Text className="mt-2 font-pregular text-sm leading-5 text-white/65">
            This store currently accepts COD only. You will pay the courier after
            receiving your package.
          </Text>
        </View>

        <View className="mt-6 rounded-[30px] bg-white px-5 py-5">
          <Text className="font-pbold text-xl text-black-100">
            Delivery details
          </Text>

          <Field
            label="Full name"
            value={fullName}
            onChangeText={setFullName}
          />
          <Field
            label="Phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
          <Field
            label="Delivery address"
            value={address}
            onChangeText={setAddress}
            multiline
          />
        </View>

        <View className="mt-6 rounded-[30px] bg-white px-5 py-5">
          <Text className="font-pbold text-xl text-black-100">
            Order summary
          </Text>

          {cartItems.map(item => (
            <View
              key={item.product._id}
              className="mt-4 flex-row items-center justify-between">
              <View className="flex-1 pr-4">
                <Text
                  numberOfLines={1}
                  className="font-psemibold text-base text-black-100">
                  {item.product.title}
                </Text>
                <Text className="font-pregular text-sm text-black-100/40">
                  Qty {item.quantity} - {item.product.category}
                </Text>
              </View>
              <Text className="font-pbold text-base text-black-100">
                Rs {item.product.price * item.quantity}
              </Text>
            </View>
          ))}

          <View className="my-5 h-px bg-black-100/10" />
          <SummaryRow label="Subtotal" value={`Rs ${subtotal}`} />
          <SummaryRow label="Delivery" value={`Rs ${DELIVERY_FEE}`} />
          <SummaryRow label="Payment" value="Cash on delivery" strong />
          <View className="mt-5 flex-row items-end justify-between">
            <View>
              <Text className="font-pregular text-sm text-black-100/45">
                Total due at doorstep
              </Text>
              <Text className="font-pbold text-3xl text-black-100">
                Rs {total}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={placeOrder}
          className="mt-6 rounded-full bg-action py-5">
          <Text className="text-center font-pbold text-lg text-white">
            Place COD Order
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: 'default' | 'phone-pad';
  multiline?: boolean;
};

const Field: React.FC<FieldProps> = ({
  label,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline,
}) => (
  <View className="mt-4">
    <Text className="mb-2 font-pmedium text-sm text-black-100/55">{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      multiline={multiline}
      textAlignVertical={multiline ? 'top' : 'center'}
      className={`rounded-[22px] bg-background-100 px-4 font-pregular text-base text-black-100 ${
        multiline ? 'min-h-[96px] py-4' : 'h-14'
      }`}
      placeholderTextColor="#999"
    />
  </View>
);

const SummaryRow = ({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) => (
  <View className="mt-2 flex-row justify-between">
    <Text
      className={`text-base ${
        strong ? 'font-psemibold text-black-100' : 'font-pregular text-black-100/50'
      }`}>
      {label}
    </Text>
    <Text
      className={`text-base ${
        strong ? 'font-pbold text-action' : 'font-psemibold text-black-100'
      }`}>
      {value}
    </Text>
  </View>
);

export default CheckoutScreen;
