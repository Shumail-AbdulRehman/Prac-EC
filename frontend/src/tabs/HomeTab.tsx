import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ImageSourcePropType,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {icons, images} from '../constants';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {CustomSearch, ProductItem} from '../components';
import {CategoriesData, ProductData} from '../constants/data';
import {removeItem} from '../utils/AsyncStorage';

type RootStackParamList = {
  Setting: undefined;
};

const HomeTab = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return ProductData;
    }

    return ProductData.filter(product => product.category === selectedCategory);
  }, [selectedCategory]);

  const heroProduct = ProductData[0];
  const trendingProducts = ProductData.slice(3);

  const navigateToProfile = async () => {
    navigation.navigate('Setting');
    await removeItem('onboarded');
  };

  return (
    <ScrollView
      className="bg-background-100"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom: 24}}>
      <View className="mx-5 flex-row items-center justify-between pt-2">
        <Image source={icons.menu} className="h-8 w-8" resizeMode="contain" />
        <Image source={images.logo} className="h-20 w-24" resizeMode="contain" />
        <TouchableOpacity onPress={navigateToProfile}>
          <Image
            source={icons.profile}
            className="h-9 w-9 rounded-full"
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <CustomSearch initialQuery="" />

      <View className="mx-5 mt-5 overflow-hidden rounded-[32px] bg-[#19171A]">
        <Image
          source={{uri: heroProduct.image[0]}}
          className="absolute right-0 top-0 h-full w-44 opacity-80"
          resizeMode="cover"
        />
        <View className="w-[64%] px-5 py-6">
          <Text className="font-psemibold text-sm uppercase tracking-[1px] text-white/60">
            Cash on delivery
          </Text>
          <Text className="mt-2 font-pbold text-3xl leading-9 text-white">
            Fresh styles, delivered fast
          </Text>
          <Text className="mt-3 font-pregular text-sm leading-5 text-white/70">
            Curated picks with verified stock and quick-loading product photos.
          </Text>
        </View>
      </View>

      <View className="mx-5 mt-6 flex-row items-end justify-between">
        <View>
          <Text className="font-pbold text-2xl text-black-100">Categories</Text>
          <Text className="font-pregular text-sm text-black-100/45">
            Browse by what you need today
          </Text>
        </View>
      </View>

      <FlatList
        data={CategoriesData}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: 20, paddingTop: 16}}
        ItemSeparatorComponent={() => <View className="w-3" />}
        renderItem={({item}) => {
          const isActive = selectedCategory === item.title;

          return (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setSelectedCategory(item.title)}
              className={`min-w-[116px] flex-row items-center rounded-full border px-2 py-2 ${
                isActive
                  ? 'border-action bg-[#FFF2F5]'
                  : 'border-black-100/5 bg-white'
              }`}>
              <Image
                source={{uri: item.image}}
                className="h-12 w-12 rounded-full"
                resizeMode="cover"
              />
              <View className="ml-2">
                <Text
                  className={`font-psemibold text-sm ${
                    isActive ? 'text-action' : 'text-black-100'
                  }`}>
                  {item.title}
                </Text>
                <Text className="font-pregular text-xs text-black-100/40">
                  {item.subtitle}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <View className="mx-5 mt-7 flex-row items-center justify-between">
        <View>
          <Text className="font-pbold text-2xl text-black-100">
            {selectedCategory === 'All' ? 'New Arrivals' : selectedCategory}
          </Text>
          <Text className="font-pregular text-sm text-black-100/45">
            {filteredProducts.length} items available
          </Text>
        </View>
        <View className="flex-row gap-x-2">
          {FeaturesData.map(item => (
            <View
              className="flex-row items-center rounded-full bg-white px-3 py-2"
              key={item.id}>
              <Text className="font-pmedium text-xs text-black-100">
                {item.title}
              </Text>
              <Image
                source={item.image}
                className="ml-1 h-4 w-4"
                resizeMode="contain"
              />
            </View>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={item => item._id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: 20, paddingVertical: 20}}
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

      <View className="mx-5 flex-row items-center overflow-hidden rounded-[28px] bg-white">
        <View className="flex-1 px-5 py-5">
          <Text className="font-pbold text-2xl text-black-100">
            COD checkout
          </Text>
          <Text className="mt-1 font-pregular text-sm leading-5 text-black-100/50">
            Pay only when your order reaches your door. No card payment needed.
          </Text>
        </View>
        <Image
          source={{uri: ProductData[4].image[0]}}
          className="h-36 w-32"
          resizeMode="cover"
        />
      </View>

      <View className="mx-5 mt-7 flex-row items-center justify-between">
        <View>
          <Text className="font-pbold text-2xl text-black-100">
            Trending Now
          </Text>
          <Text className="font-pregular text-sm text-black-100/45">
            Customer favorites this week
          </Text>
        </View>
      </View>

      <FlatList
        data={trendingProducts}
        keyExtractor={item => `trending-${item._id}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: 20, paddingVertical: 20}}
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
    </ScrollView>
  );
};

export default HomeTab;

type FeaturesDataProps = {
  id: number;
  title: string;
  image: ImageSourcePropType;
};

export const FeaturesData: FeaturesDataProps[] = [
  {
    id: 1,
    title: 'Sort',
    image: icons.sort,
  },
  {
    id: 2,
    title: 'Filter',
    image: icons.filter,
  },
];
