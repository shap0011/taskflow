import { AppHeader } from "@/components/app-header";
import { TaskWorkspace } from "@/components/task-workspace";

export default function Home() {
  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <h1 className="text-2xl font-semibold sm:text-3xl">My workspace</h1>
        <p className="mt-1">Your tasks and calendar in one place.</p>
        <TaskWorkspace />
      </main>
    </>
  );
}
