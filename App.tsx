import { StatusBar } from 'expo-status-bar';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { TodoInput } from './components/todoInput';
import { TodoItem } from './components/todoItem';
import { useTodos } from './hooks/useTodos';

export default function App() {
  const { todos, isLoaded, addTodo, handleToggleTodo } = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <TodoInput onAddTodo={addTodo} />

      {isLoaded ? (
        <ScrollView>
          {todos.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              onToggleTodo={handleToggleTodo}
            />
          ))}
        </ScrollView>
      ) : (
        <Text style={styles.loading}>Loading...</Text>
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  loading: {
    fontSize: 16,
    color: '#999',
  },
});
