import React from 'react';
import { ScrollView, Text, View } from 'react-native';

const ProfileScreen = () => {
  return (
    <ScrollView>
      <View>
        <Text>Profile Screen</Text>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;

//add or delete task logic
// const addTodo = useCallback((text: string) => {
// const trimed =task.trim();
// if(!trimed) return

// if(editId) {
//   setTasks((prev) => prev.map((t)=>t.id===editId ? {...t, title: trimed} : t))
//   setEditId(null);
// } else {
//   setTasks((prev) => [...prev,{ id: Date.now().toString(), title: trimed }]);
// }

// dispatch(addTodo(text));
// setTask('');
// },
// [dispatch],
// );

//Delete task logic
// const deleteTask = useCallback((id: string) => {
//   // setTasks((prev) => prev.filter((t) => t.id !== id));
//   dispatch(removeTodo(id));
// }, []);

//start editing task
// const startEditTask = useCallback(
// (id: string) => {
//   const taskToEdit = tasks.find(t => t.id === id);
//   if (taskToEdit) {
//     setTask(taskToEdit.title);
//     setEditId(id);
//   }
// },[task]
// );
