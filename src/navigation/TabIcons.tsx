import Icon from '../components/Icons';
import React from 'react';

interface TabIconProps {
  focused: boolean;
  size: number;
  color: string;
}

export const CalculatorIcon: React.FC<TabIconProps> = ({focused, size, color}) => {
  return (
    <Icon
      name={focused ? 'calculator' : 'calculator-outline'}
      size={size}
      color={color}
      iconFamily="Ionicons"
    />
  );
};

export const NotificationIcon: React.FC<TabIconProps> = ({focused, size, color}) => {
  return (
    <Icon
      name={focused ? 'notifications' : 'notifications-outline'}
      size={size}
      color={color}
      iconFamily="Ionicons"
    />
  );
};

export const PhotoIcon: React.FC<TabIconProps> = ({focused, size, color}) => {
  return (
    <Icon
      name={focused ? 'photo' : 'photo-camera-back'}
      size={size}
      color={color}
      iconFamily="MaterialIcons"
    />
  );
};

export const TextIcon: React.FC<TabIconProps> = ({focused, size, color}) => {
  return (
    <Icon
      name={focused ? 'document-text' : 'document-text-outline'}
      size={size}
      color={color}
      iconFamily="Ionicons"
    />
  );
};
