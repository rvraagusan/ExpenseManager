import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Text, View, TextInput, Button, FlatList, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

interface Expense {
  id: string;
  amount: number;
  description: string;
  date: string;
}

export default function App() {
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect( () => {
    const loadExpense = async () => {
      try {
        const storedExpenses = await AsyncStorage.getItem('expenses');
        if (storedExpenses) {
          setExpenses(JSON.parse(storedExpenses));
        }
      } catch (error) {
        console.error('Error loading expenses:', error);
      }
    };
    loadExpense();
  }, []);

  const addExpense = () => {
    if (!amount || !description) {
      Alert.alert('Error', 'Please enter both amount and description');
      return;
    }
    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      description, 
      date: new Date().toLocaleDateString(),
    };

    setExpenses([...expenses, newExpense]);
    setAmount('');
    setDescription('');
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const renderItem = ({item}: {item: Expense }) => (
    <View style={styles.expenseItem}>
      <Text style={styles.expenseText}>{item.description}</Text>
      <Text style={styles.expenseText}>${item.amount.toFixed(2)}</Text>
      <Text style={styles.expenseText}>{item.date}</Text>
      <Button title='Delete' color="red" onPress={() => deleteExpense(item.id)}/>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}> Expense Manager</Text>
      <View style={styles.inputContainer}>
        <TextInput 
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        />

        <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        />
        <Button title="Add Expense" onPress={addExpense}/>
      </View>

      <FlatList
      data={expenses}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      style={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  list: {
    flex: 1,
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  expenseText: {
    fontSize: 16,
  },
})