import * as React from 'react';
import { useState, useCallback } from 'react';
import {
  FlatList,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StyleSheet } from 'react-native';
import { addTodo, deleteTodo, updateTodo } from '../features/todoSlice';
import { useAppSelector, useAppDispatch } from '../hooks/hook';

type Task = { id: string; title: string };
type TaskItemProps = {
  item: Task;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};
const TaskItem = React.memo(({ item, onEdit, onDelete }: TaskItemProps) => {
  console.log('Rendering task;', item.title);
  return (
    <View style={styles.taskRow}>
      <Text style={styles.taskText}>{item.title}</Text>
      <View style={styles.taskButtons}>
        <TouchableOpacity
          onPress={() => onEdit(item.id)}
          style={styles.editBtn}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDelete(item.id)}
          style={styles.deleteBtn}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});
function TodoScreen() {
  const [task, setTask] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const todos = useAppSelector(state => state.todos);

  const handleAddOrUpdate = useCallback(() => {
    if (!task.trim()) return;
    if (editId) {
      dispatch(updateTodo({ id: editId, text: task }));
      setEditId(null);
    } else {
      dispatch(addTodo(task));
    }
    setTask('');
  }, [task, editId, dispatch]);
  return (
    <SafeAreaView style={styles.container}>
      {/* Input + Add/Update Button */}
      <View style={styles.addTask}>
        <TextInput
          style={styles.input}
          placeholder="Enter task"
          value={task}
          onChangeText={setTask} // ✅ correct way
        />
        <TouchableOpacity onPress={handleAddOrUpdate} style={styles.editBtn}>
          <Text style={styles.addTaskBtn}>
            {editId ? 'Update Task' : 'Add Task'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem
            item={item}
            onEdit={task => {
              setTask(task.title);
              setEditId(task.id);
            }}
            onDelete={id => dispatch(deleteTodo(id))}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 5,
    flex: 1,
    marginRight: 15,
  },
  taskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  taskText: { fontSize: 16 },
  addTask: { flexDirection: 'row', justifyContent: 'space-between' },
  addTaskBtn: { color: 'green' },
  taskButtons: { flexDirection: 'row' },
  editBtn: {
    backgroundColor: 'blue',
    padding: 6,
    marginRight: 5,
    borderRadius: 5,
  },
  deleteBtn: { backgroundColor: 'red', padding: 6, borderRadius: 5 },
  btnText: { color: 'white', fontWeight: 'bold' },
});

export default TodoScreen;
