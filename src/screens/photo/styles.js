import { StyleSheet } from "react-native";
import { fontSize } from './../../utils/Theme';


export const styles = StyleSheet.create({
   safeArea: {
    flex: 1,
    backgroundColor: '#f6f8fc',
  },
  container:{
    flex:1,
    backgroundColor: '#f6f8fc'
  },
  topSection: {
    height: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: fontSize(40),
  },
  bottomSection: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    //paddingTop:fontSize(30),
    
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: fontSize(30),
    backgroundColor: '#fff'
  },
  button: {
    width: 220,
    paddingVertical: fontSize(14),
    backgroundColor: '#2575fc',
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#2575fc',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: fontSize(17),
    letterSpacing: 1,
  },
  galleryImage: {
    width: 120,
    height: 120,
    borderRadius: 16,
    margin: fontSize(8),
    backgroundColor: '#eee',
  }
})