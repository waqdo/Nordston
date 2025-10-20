import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
   safeArea: {
    flex: 1,
    backgroundColor: '#f6f8fc',
  },
  
  ripple: {
    width: 150,
    height: 150,
    //backgroundColor: 'rgba(249, 114, 99, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    // iOS
    
  },
  
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 26,
    
    
  }
});