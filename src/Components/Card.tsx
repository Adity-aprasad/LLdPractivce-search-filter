import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'; // Import hook
import React from 'react'

const Card = React.memo( ({data}) => {
    const navigation=useNavigation();
    const {title,company,location,salary}=data;

    const handlePress=()=>{
        navigation.navigate('JobDetalis', { jobItem: data })
    }

  return (
   
   <View style={styles.container}>
      <TouchableOpacity onPress={handlePress}>
        <Text style={styles.title}>{title}</Text>
        <Text>{company}</Text>
        <Text>{location}</Text>
        <Text style={styles.salary}>{salary}</Text>
      </TouchableOpacity>
    </View>
    
  
  )
})

export default Card

const styles = StyleSheet.create({

     container: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
  },
  title: { fontWeight: 'bold', fontSize: 16 },
  salary: { color: 'green' }
})