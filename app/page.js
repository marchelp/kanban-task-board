import AddTaskForm from "./components/AddTaskForm/AddTaskForm";
import KanbanBoard from "./components/KanbanBoard/KanbanBoard";

export default function Home() {
  return (
    <main>
    <h1 className="font-bold text-2xl my-2 mx-auto w-full text-center">
      KANBAN TASK BOARD
    </h1>
      <section>
        <AddTaskForm />
        <KanbanBoard/>
      </section>
    </main>
  );
}
