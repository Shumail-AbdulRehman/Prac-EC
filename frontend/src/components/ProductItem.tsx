import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {ItemDetails} from '../constants/types';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteStackParamList} from '../../App';
import {useAppDispatch} from '../store';
import {addToCart} from '../store/cartSlice';

type ProductItemProps = {
  image: string;
  title: string;
  description: string;
  price: number;
  priceBeforeDeal: number;
  priceOff: string;
  stars: number;
  numberOfReview: number;
  itemDetails: ItemDetails;
  containerClassName?: string;
};

const ProductItem: React.FC<ProductItemProps> = ({
  image,
  title,
  description,
  price,
  priceBeforeDeal,
  priceOff,
  stars,
  numberOfReview,
  itemDetails,
  containerClassName = 'w-60',
}) => {
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<StackNavigationProp<RouteStackParamList, 'ProductDetails'>>();

  const navigateToProductsDetails = () => {
    navigation.navigate('ProductDetails', {itemDetails});
  };

  const handleAddToCart = () => {
    dispatch(addToCart(itemDetails));
  };

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      className={`${containerClassName} overflow-hidden rounded-[28px] bg-white`}
      style={{
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 8},
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 3,
      }}
      onPress={navigateToProductsDetails}>
      <View className="relative">
        <Image source={{uri: image}} className="h-48 w-full" />
        <View className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1">
          <Text className="font-psemibold text-xs text-action">{priceOff}</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleAddToCart}
          className="absolute bottom-3 right-3 h-11 w-11 items-center justify-center rounded-full bg-action">
          <Text className="font-pbold text-2xl leading-7 text-white">+</Text>
        </TouchableOpacity>
      </View>

      <View className="px-4 pb-4 pt-3">
        <Text
          numberOfLines={1}
          className="font-pbold text-lg text-black-100">
          {title}
        </Text>
        <Text
          numberOfLines={2}
          className="mt-1 min-h-[38px] font-pregular text-sm text-black-100/50">
          {description}
        </Text>

        <View className="mt-3 flex-row items-end justify-between">
          <View>
            <Text className="font-pbold text-xl text-black-100">Rs {price}</Text>
            <Text className="font-pregular text-sm text-black-100/40 line-through">
              Rs {priceBeforeDeal}
            </Text>
          </View>
          <View className="rounded-full bg-[#FFF2F5] px-2 py-1">
            <Text className="font-psemibold text-xs text-action">
              {stars.toFixed(1)} star{' '}
              {numberOfReview > 999 ? '1k+' : numberOfReview}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductItem;
