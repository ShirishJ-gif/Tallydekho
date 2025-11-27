declare module "react-native-vector-icons/MaterialIcons" {
  import * as React from "react";
  import { TextStyle, TextProps } from "react-native";

  export interface MaterialIconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
    style?: TextStyle;
  }

  export default class MaterialIcons extends React.Component<MaterialIconProps> {}
}


