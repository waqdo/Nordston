import { Dimensions } from "react-native";

export const screenHeight = Dimensions.get('screen').height
export const screenWidth = Dimensions.get('screen').width

export enum FONTS {
  heading = "CormorantGaramond-Medium",
  heading2 = "CormorantGaramond-Regular",
}

export enum Colors {
  primary = '#FFC201',
  active = '#1054E8',
  inactive = '#666',
  lightText = "#222",
  background = '#fff',
  text = '#222',
}



