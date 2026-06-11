import {View, Text, FlatList} from 'react-native';
import React, {useMemo} from 'react';
import {RouteProp} from '@react-navigation/native';
import {CustomSearch, ProductItem} from '../components';
import {ProductData} from '../constants/data';

type RootStackParamList = {
  Search: {query: string} | undefined;
};
type ScreenRouteProps = RouteProp<RootStackParamList, 'Search'>;

interface SearchProps {
  route: ScreenRouteProps;
}

const SearchTab: React.FC<SearchProps> = ({route}) => {
  const {query = ''} = route.params || {};

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return ProductData;
    }

    return ProductData.filter(product =>
      [product.title, product.category, product.description, ...product.tags]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  return (
    <View className="flex-1 bg-background-100 pt-10">
      <View className="px-5">
        <Text className="font-pbold text-3xl text-black-100">Search</Text>
        <Text className="mt-1 font-pregular text-sm text-black-100/45">
          Find products by category, style, or name
        </Text>
      </View>

      <View className="mt-5">
        <CustomSearch initialQuery={query} />
      </View>

      <FlatList
        data={results}
        keyExtractor={item => item._id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{padding: 20, paddingBottom: 110}}
        columnWrapperStyle={{gap: 14}}
        ItemSeparatorComponent={() => <View className="h-4" />}
        ListEmptyComponent={
          <View className="mt-14 rounded-[30px] bg-white px-6 py-10">
            <Text className="text-center font-pbold text-2xl text-black-100">
              No products found
            </Text>
            <Text className="mt-2 text-center font-pregular text-base text-black-100/50">
              Try sneakers, beauty, fashion, watch, or kids.
            </Text>
          </View>
        }
        renderItem={({item}) => (
          <View className="flex-1">
            <ProductItem
              containerClassName="w-full"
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
          </View>
        )}
      />
    </View>
  );
};

export default SearchTab;
