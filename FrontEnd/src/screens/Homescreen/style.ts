import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
  container: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  //backgroundColor: '#181411',
  },
  Boxmid:{
    //backgroundColor:'red',
    marginTop:100,
    marginHorizontal:10
  },
  AppTitle:{
    fontSize:32,
    fontWeight:'bold',
    alignSelf:'center',
    marginBottom:20
  },
  TextBox: {
    borderWidth: 1,
    padding: 15,
    marginBottom: 10,
    borderRadius: 20,
    backgroundColor: '#e2e2e2ff'
  },
  SendButton:{
    padding:20,
    backgroundColor:'#0783ffff',
    alignItems:'center',
    marginHorizontal:50,
    marginTop:20,
    borderRadius:15,
  },
  SendButtonText:{
    fontWeight:'bold',
    fontSize:24,
    color:'#e9e9e9ff'
  },
  ListBox:{
    borderRadius:10,
    backgroundColor:'#e2e2e2ff',
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginTop: 30,
    marginHorizontal:10
  },
  item: {
    
  },
  itemTitle: {
    fontWeight: "bold",
    fontSize: 24
  }
});