import { StyleSheet, Text, View,TextInput,Button,FlatList} from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useJob } from '../Context/JobContext'
import Card from '../Components/Card';



const Home = () => {
const {job,getJobSearch}=useJob();
const [searchText,setSearchText]=useState('');
const [isActive,setIsActive]=useState(null);
const [isLoading,setLoading]=useState(false);

// this will be the data that will give to flatlist 
// it will handle filter and search 

useEffect(() => {
  setLoading(true);
  setTimeout(() => {
    setLoading(false);
  }, 1000);
}, []);

const finalData=useMemo(()=>{
    let data=getJobSearch(searchText);
    if(isActive && Array.isArray(data)){
        return data.filter(item=>item.location?.toLowerCase()===isActive.toLowerCase())
    }
    return data;
},[searchText,job,isActive])


const handlePress=()=>{
  setIsActive(prev => (prev ? null : "chennai"));
}


const renderData= useCallback(({item})=>{
    return <Card data={item} />
},[])



  return (
    <View style={styles.container}>
        <View style={styles.container1}>
            <TextInput
            style={styles.input}
            placeholder='...search'
            value={searchText}
            onChangeText={setSearchText}
            />
            <Button
            title='Apply filter'
            onPress={handlePress}
            />
        </View>
        {finalData.length === 0?(
            <Text style={{ textAlign: 'center', marginTop: 20 }}>
              No jobs found
             </Text>
        ):(
             <FlatList
        data={finalData}
        keyExtractor={(item)=>item.id}
        renderItem={renderData}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        />
        )}
       
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:10,

    },
    container1:{
        paddingTop:30,
    },
    input:{
        padding:10,
        borderWidth:2,
        borderColor:'black'
    }

})


