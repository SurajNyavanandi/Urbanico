import { Dimensions } from 'react-native';

export const RFValue = (fontSize: number) => {
  const { height, width } = Dimensions.get('window');
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};