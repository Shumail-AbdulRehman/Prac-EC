import {ImageSourcePropType} from 'react-native';

type SplashTypes = {
  image: ImageSourcePropType;
  title: string;
  description: string;
};

type FeaturesTypes = {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
};
type ItemDetails = ProductTypes;
type ProductTypes = {
  image: string[];
  status?: {
    icon?: string;
    name?: string;
  };
  _id: string;
  title: string;
  category: string;
  accentColor?: string;
  description: string;
  price: number;
  priceBeforeDeal: number;
  priceOff: string;
  stars: number;
  numberOfReview: number;
  ukSide?: string[] | number[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  __v: number;
};
type TabBarTypes = {
  title?: string;
  image: string;
  link: string;
  inActiveColor: string;
  activeColor: string;
  inActiveBGColor?: string;
  activeBGColor?: string;
};

export type {
  SplashTypes,
  FeaturesTypes,
  ProductTypes,
  TabBarTypes,
  ItemDetails,
};
