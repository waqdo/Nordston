
import {Dimensions} from 'react-native';
import DeviceInfo from 'react-native-device-info';
const isTablet = DeviceInfo.isTablet();



export const fontSize = size => {
  return isTablet && Dimensions.get('window').width > 650
    ? size * 1.5
    : ternaryCondition(Dimensions.get('window').height < 650, size * 0.7, size);
};

export const ternaryCondition = (condition, then, other) => {
  if (condition) {
    return then;
  } else {
    return other;
  }
};