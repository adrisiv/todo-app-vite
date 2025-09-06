import html from './app.html?raw';
import todoStore, { Filters } from "../store/todo.store.js";
import { renderTodos, renderPending } from './use-cases/index.js';

const ElementIDs = {
    ClearCompleted: '.clear-completed',
    TodoList: '.todo-list',
    NewTodoInput: '#new-todo-input',
    TodoFilters: '.filtro',
    PendingCountLabel: '#pending-count'
};

/**
 * 
 * @param {String} elemntId 
 */

export const App = ( elemntId ) => {

    const displayTodos = () => {
        const todos = todoStore.getTodos( todoStore.getCurrentFilter() );
        renderTodos( ElementIDs.TodoList, todos );
        updatePendingCount();
    };

    const updatePendingCount = () => {
        renderPending( ElementIDs.PendingCountLabel );
    };

    (() => {
        const app = document.createElement('div');
        app.innerHTML = html;
        document.querySelector(elemntId).append( app );
        displayTodos();

    })();

    // HTML references

    const newDesctiptionInput = document.querySelector( ElementIDs.NewTodoInput );
    const todoListUl = document.querySelector( ElementIDs.TodoList );
    const clearCompletedButton = document.querySelector( ElementIDs.ClearCompleted );
    const filtersLis = document.querySelectorAll( ElementIDs.TodoFilters );

    //Listeners

    newDesctiptionInput.addEventListener('keyup', (e) => {

        if( e.keyCode !== 13 ) return; // Any key will take you out from the function
        if (e.target.value.trim().lenght === 0 ) return;

        todoStore.addTodo( e.target.value );
        displayTodos();
        e.target.value = '';

    });

    todoListUl.addEventListener('click', (e) => {

        const element = e.target.closest('[data-id]'); // This line look for the closest parent.
        todoStore.toggleTodo( element.getAttribute('data-id') );
        displayTodos();

    });

    todoListUl.addEventListener('click', (e) => {
        const isDestroyElement = e.target.className === 'destroy';
        const element = e.target.closest('[data-id]');
        if ( !element || !isDestroyElement) return;
   
        todoStore.deleteTodo( element.getAttribute('data-id') );
        displayTodos();

    });

    clearCompletedButton.addEventListener('click', () => {

        todoStore.deleteCompleted();        
        displayTodos();

    });

    filtersLis.forEach( element => {

        element.addEventListener('click', (e) => {
            filtersLis.forEach( e => e.classList.remove('selected') );
            e.target.classList.add('selected');

            switch( e.target.text ) {
                case 'Todos':
                    todoStore.setFilter(Filters.All);
                    break;
                case 'Pendientes':
                    todoStore.setFilter(Filters.Pending);
                    break;
                case 'Completados':
                    todoStore.setFilter(Filters.Completed);
                    break;
            };

        displayTodos();

        });

    });

};