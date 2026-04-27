import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const JobDetalis = ({route}) => {
    const { jobItem } = route.params; 
    const {title,location,salary,description,company}=jobItem ;
    console.log(jobItem )

    const handlePress=()=>{
        console.log('applies')
        // can use react toast 

    }
  return (
     
       <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text>{company}</Text>
            <Text>{location}</Text>
            <Text style={styles.salary}>{salary}</Text>
            <Button
            title='apply'
            onPress={handlePress}
            
            />
        </View>
  )
}

export default JobDetalis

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