// // app/modal.tsx
// import React, { useState, useEffect } from 'react';
// import { View } from 'react-native';
// import { Button, TextInput } from 'react-native-paper';
// import { useRouter, useLocalSearchParams } from 'expo-router';


// export default function ModalScreen() {
//   const { id, title } = useLocalSearchParams();
//   const [text, setText] = useState(title as string);
//   const router = useRouter();

//   const saveTodo = () => {
//     // Normally you would update the todo in global state or store
//     console.log('Save Todo:', id, text);
//     router.back();
//   };

//   return (
//     <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
//       <TextInput
//         label="Edit Todo"
//         value={text}
//         onChangeText={setText}
//         mode="outlined"
//         style={{ marginBottom: 20 }}
//       />
//       <Button mode="contained" onPress={saveTodo}>
//         Save
//       </Button>
//     </View>
//   );
// }


// 2
import React, { useState } from "react";
import { View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function ModalScreen() {
  const { id, title } = useLocalSearchParams<{ id: string; title: string }>();

  const [text, setText] = useState(title as string);
  const router = useRouter();

  const saveTodo = () => {
    console.log("Save Todo:", id, text);

    // Call the update function from the main screen
    if (globalThis.updateTodo && id) {
      const idStr = Array.isArray(id) ? id[0] : id;
      globalThis.updateTodo(idStr, text);
    }

    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <TextInput
        label="Edit Todo"
        value={text}
        onChangeText={setText}
        mode="outlined"
        style={{ marginBottom: 20 }}
      />
      <Button mode="contained" onPress={saveTodo}>
        Save
      </Button>
    </View>
  );
}
