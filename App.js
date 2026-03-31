import { useState } from 'react';
import { View, FlatList } from 'react-native';
import { CheckBox, Input, Text, Button } from '@rneui/themed';

const DEFAULT_TASKS = [
  { key: '1', completed: false, description: 'Buy groceries' },
  { key: '2', completed: true, description: 'Walk the dog' },
  { key: '3', completed: false, description: 'Read a book' },
];

export default function App() {
  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [inputValue, setInputValue] = useState('');

  function toggleTask(key) {
    setTasks(tasks.map(task =>
      task.key === key ? { ...task, completed: !task.completed } : task
    ));
  }

  function addTask() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const newTask = {
      key: Date.now().toString(),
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
        keyExtractor={item => item.key}
        renderItem={({ item }) => (
          <CheckBox
            key={item.key}
            checked={item.completed}
            onPress={() => toggleTask(item.key)}
            title={item.description}
            titleStyle={item.completed
              ? { textDecorationLine: 'line-through', textDecorationStyle: 'solid' }
              : undefined}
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
