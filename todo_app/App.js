import { useState } from 'react';
import { View, FlatList } from 'react-native';
import { CheckBox, Input, Text, Button } from '@rneui/themed';

const DEFAULT_TASKS = [
  { id: '1', completed: false, description: 'Buy groceries' },
  { id: '2', completed: true, description: 'Walk the dog' },
  { id: '3', completed: false, description: 'Read a book' },
];

export default function App() {
  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [inputValue, setInputValue] = useState('');

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  function addTask() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const newTask = {
      id: Date.now().toString(),
      completed: false,
      description: trimmed,
    };
    setTasks([...tasks, newTask]);
    setInputValue('');
  }

  return (
    <View>
      <Text h3>Todo List</Text>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CheckBox
            key={item.id}
            checked={item.completed}
            onPress={() => toggleTask(item.id)}
            title={
              <Text
                style={item.completed
                  ? { textDecorationLine: 'line-through', textDecorationStyle: 'solid' }
                  : undefined}
              >
                {item.description}
              </Text>
            }
          />
        )}
      />
      <Input
        placeholder="New task..."
        value={inputValue}
        onChangeText={setInputValue}
        onSubmitEditing={addTask}
      />
      <Button title="Add" onPress={addTask} />
    </View>
  );
}
