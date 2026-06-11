import {RouteProp, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import React, {useMemo} from 'react';
import {FlatList, Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {RouteStackParamList} from '../../App';
import {icons} from '../constants';
import {ProductItem} from '../components';
import {ProductData} from '../constants/data';
import {useAppDispatch} from '../store';
import {addToCart} from '../store/cartSlice';

type ScreenRouteProps = RouteProp<RouteStackParamList, 'ProductDetails'>;

type ProductDetailsProps = {
  route: ScreenRouteProps;
};

const ProductsDetailsScreen: React.FC<ProductDetailsProps> = ({route}) => {
  const {itemDetails} = route.params || {};
  const dispatch = useAppDispatch();
  const navigation = useNavigation<StackNavigationProp<RouteStackParamList>>();

  const similarProducts = useMemo(() => {
    if (!itemDetails) {
      return [];
    }

    return ProductData.filter(
      product =>
        product.category === itemDetails.category && product._id !== itemDetails._id,
    ).slice(0, 4);
  }, [itemDetails]);

  if (!itemDetails) {
    return (
      <View className="flex-1 items-center justify-center bg-background-100 px-6">
        <Text className="font-pbold text-2xl text-black-100">
          Product unavailable
        </Text>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="mt-5 rounded-full bg-action px-6 py-3">
          <Text className="font-pbold text-white">Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const sizes = itemDetails.ukSide?.length ? itemDetails.ukSide : ['One size'];

  const handleAddToCart = () => {
    dispatch(addToCart(itemDetails));
  };

  const handleBuyNow = () => {
    dispatch(addToCart(itemDetails));
    navigation.navigate('Checkout');
  };

  const navigateToCart = () => {
    dispatch(addToCart(itemDetails));
    navigation.navigate('HomeScreen', {screen: 'Cart'});
  };

  return (
    <ScrollView
      className="bg-background-100"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom: 28}}>
      <View className="relative">
        <Image
          source={{uri: itemDetails.image[0]}}
          className="h-[420px] w-full"
          resizeMode="cover"
        />
        <View className="absolute left-4 right-4 top-10 flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="h-11 w-11 items-center justify-center rounded-full bg-white/95">
            <Image
              source={icons.next1}
              className="h-6 w-6 rotate-180"
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={navigateToCart}
            className="h-11 w-11 items-center justify-center rounded-full bg-white/95">
            <Image source={icons.cart} className="h-6 w-6" resizeMode="contain" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="-mt-9 rounded-t-[36px] bg-background-100 px-5 pt-6">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="font-pbold text-3xl leading-9 text-black-100">
              {itemDetails.title}
            </Text>
            <Text className="mt-1 font-pmedium text-base text-action">
              {itemDetails.category}
            </Text>
          </View>
          <View className="rounded-full bg-white px-3 py-2">
            <Text className="font-pbold text-sm text-black-100">
              {itemDetails.stars.toFixed(1)} star
            </Text>
          </View>
        </View>

        <View className="mt-4 flex-row items-end gap-x-3">
          <Text className="font-pbold text-3xl text-black-100">
            Rs {itemDetails.price}
          </Text>
          <Text className="pb-1 font-pregular text-lg text-black-100/35 line-through">
            Rs {itemDetails.priceBeforeDeal}
          </Text>
          <Text className="pb-1 font-pbold text-base text-action">
            {itemDetails.priceOff}
          </Text>
        </View>

        <Text className="mt-5 font-pregular text-base leading-6 text-black-100/55">
          {itemDetails.description}
        </Text>

        <View className="mt-6">
          <View className="flex-row items-center justify-between">
            <Text className="font-pbold text-xl text-black-100">
              Select size
            </Text>
            <Text className="font-pregular text-sm text-black-100/45">
              {itemDetails.numberOfReview} reviews
            </Text>
          </View>
          <View className="mt-3 flex-row flex-wrap gap-3">
            {sizes.map(size => (
              <TouchableOpacity
                key={String(size)}
                activeOpacity={0.85}
                className="min-w-[54px] items-center rounded-full border border-action bg-white px-4 py-3">
                <Text className="font-psemibold text-action">{size}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="mt-6 flex-row gap-x-3">
          {StatusData.map(item => (
            <View
              key={item.id}
              className="flex-1 rounded-[22px] bg-white px-3 py-4">
              <Image source={item.icon} className="h-6 w-6" resizeMode="contain" />
              <Text className="mt-2 font-psemibold text-sm text-black-100">
                {item.name}
              </Text>
              <Text className="mt-1 font-pregular text-xs leading-4 text-black-100/45">
                {item.description}
              </Text>
            </View>
          ))}
        </View>

        <View className="mt-6 flex-row gap-x-3">
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleAddToCart}
            className="flex-1 rounded-full border border-action bg-white py-4">
            <Text className="text-center font-pbold text-base text-action">
              Add to Cart
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleBuyNow}
            className="flex-1 rounded-full bg-action py-4">
            <Text className="text-center font-pbold text-base text-white">
              Buy with COD
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mt-6 rounded-[28px] bg-[#FFF2F5] px-5 py-4">
          <Text className="font-psemibold text-sm uppercase text-action">
            Delivery promise
          </Text>
          <Text className="mt-1 font-pbold text-2xl text-black-100">
            Delivered in 24-48 hours
          </Text>
          <Text className="mt-1 font-pregular text-sm text-black-100/50">
            Cash on delivery is the only payment method for this checkout.
          </Text>
        </View>

        {similarProducts.length > 0 && (
          <View className="mt-8">
            <Text className="font-pbold text-2xl text-black-100">
              Similar picks
            </Text>
            <FlatList
              data={similarProducts}
              keyExtractor={item => `similar-${item._id}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingVertical: 18}}
              ItemSeparatorComponent={() => <View className="w-4" />}
              renderItem={({item}) => (
                <ProductItem
                  image={item.image[0]}
                  title={item.title}
                  description={item.description}
                  price={item.price}
                  priceBeforeDeal={item.priceBeforeDeal}
                  priceOff={item.priceOff}
                  stars={item.stars}
                  numberOfReview={item.numberOfReview}
                  itemDetails={item}
                />
              )}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default ProductsDetailsScreen;

const StatusData = [
  {
    id: 0,
    icon: icons.lock,
    name: 'Verified stock',
    description: 'Ready to dispatch from local inventory.',
  },
  {
    id: 1,
    icon: icons.calender,
    name: 'Fast delivery',
    description: 'Packed and shipped within one business day.',
  },
  {
    id: 2,
    icon: icons.offer,
    name: 'Easy return',
    description: 'Return window available after delivery.',
  },
];
