// app/(tabs)/index.tsx
import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { Button, Card, TextInput, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';


interface Todo {
  id: string;
  title: string;
}

// 2
// export default function HomeScreen() {
//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [text, setText] = useState('');
//   const router = useRouter();

//   const addTodo = () => {
//     if (!text) return;
//     setTodos([...todos, { id: Date.now().toString(), title: text }]);
//     setText('');
//   };


//   const deleteTodo = (id: string) => {
//     setTodos(todos.filter(todo => todo.id !== id));
//   };

//   const editTodo = (todo: Todo) => {
//     // Navigate to modal screen with todo id
//     router.push({
//       pathname: '/modal',
//       params: { id: todo.id, title: todo.title },
//     });
//   };

//   return (
//     <View style={{ flex: 1, padding: 20 }}>
//       <TextInput
//         label="Add Todo"
//         value={text}
//         onChangeText={setText}
//         mode="outlined"
//         style={{ marginBottom: 10 }}
//       />
//       <Button mode="contained" onPress={addTodo} style={{ marginBottom: 20 }}>
//         Add
//       </Button>

//       <FlatList
//         data={todos}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <Card style={{ marginBottom: 10, padding: 10 }}>
//             <Text>{item.title}</Text>
//             <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
//               <Button onPress={() => deleteTodo(item.id)}>Delete</Button>
//               <Button onPress={() => editTodo(item)}>Edit</Button>
//             </View>
//           </Card>
//         )}
//       />
//     </View>
//   );
// }

// declare global {
//   var updateTodo: (id: string, newTitle: string) => void;
// }




export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: "1", title: "Buy milk" },
    { id: "2", title: "Go running" },
  ]);
  const router = useRouter();
  const [text, setText] = useState("");

  // --- Add new todo
  const addTodo = () => {
    if (!text.trim()) return;
    setTodos((prev) => [...prev, { id: Date.now().toString(), title: text }]);
    setText("");
  };

  // --- Delete todo
  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };


  // --- Edit todo
  const handleEdit = (item: Todo) => {
    router.push({
      pathname: "/modal",
      params: { id: item.id, title: item.title },
    });
  };

  // --- Save edited todo (called from modal)
  const handleSave = (id: string, newTitle: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
    );
  };


  // --- Expose global method so modal can update the list
  globalThis.updateTodo = handleSave;

  return (
    <View style={{ padding: 20, flex: 1 }}>
      <TextInput
        label="Add Todo"
        value={text}
        onChangeText={setText}
        mode="outlined"
        style={{ marginBottom: 10 }}
      />
      <Button mode="contained" onPress={addTodo} style={{ marginBottom: 20 }}>
        Add Todo
      </Button>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 10, padding: 15 }}>
            <Text variant="titleMedium">{item.title}</Text>
            <View style={{ flexDirection: "row", marginTop: 10 }}>
              <Button onPress={() => handleEdit(item)}>Edit</Button>
              <Button onPress={() => deleteTodo(item.id)}>Delete</Button>
            </View>
          </Card>
        )}
      />
    </View>
  );
}