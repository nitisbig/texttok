


import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

const fetchTodos = async (): Promise<Todo[]> => {
  const res = await axios.get("https://dummyjson.com/todos");
  return res.data.todos;
};

export function useTodos() {
  return useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });
}
