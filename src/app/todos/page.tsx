import { TodoForm } from '@/components/TodoForm';
import { TodoList } from '@/components/TodoList';

export default function TodosPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Todos</h1>
          <p className="text-gray-600">Manage your tasks and stay organized</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <TodoForm />
          </div>
          
          <div className="lg:col-span-2">
            <TodoList />
          </div>
        </div>
      </div>
    </div>
  );
}
