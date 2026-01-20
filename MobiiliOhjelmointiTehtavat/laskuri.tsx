import { useState } from 'react';
import { TextInput, View, Button, Text } from 'react-native';

export default function Laskur() {

  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [result, setResult] = useState(0);

  const handleAddition = () => {
    const sum = (parseFloat(firstNumber)) + (parseFloat(secondNumber));
    setResult(sum);
  }
  const handleSubstraction = () => {
    const diff = (parseFloat(firstNumber)) - (parseFloat(secondNumber));
    setResult(diff);
  }

return(   
  <View>   
      <Text>Result: {result}</Text>
      <TextInput 
        placeholder='Anna ensimmäinen numero'
        keyboardType='numeric'
        onChangeText={text => setFirstNumber(text)}
        value={firstNumber}
      />
      <TextInput 
        placeholder='Anna toinen numero'
        keyboardType='numeric'
        onChangeText={text => setSecondNumber(text)}
        value={secondNumber}
      />
      <View>
        <Button title="+" onPress={(handleAddition)} />
        <Button title="-" onPress={(handleSubstraction)} />
      </View>
  </View>
)
}