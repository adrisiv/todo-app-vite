import { Todo } from "../todos/models/todo.model.js";

export const Filters = {

    // Al the filters created.
    All: 'all',
    Completed: 'Completed',
    Pending: 'Pending'

}

const state = {

    // All the todos listed
    todos: [
        new Todo('Piedra del alma'),
        new Todo('Piedra del espacio'),
        new Todo('Piedra del tiempo'),
        new Todo('Piedra del poder'),
        new Todo('Piedra del realidad'),
    ],
    // Filter showed
    filter: Filters.All,
}

const initStore = () => {
    loadStore();
    console.log('InitStore');
};

const loadStore = () => {
    if( !localStorage.getItem('state') ) return;

    const { todos = [], filter = Filters.All } = JSON.parse( localStorage.getItem('state' ));
    state.todos = todos;
    state.filter = filter;
};

const saveStateToLocalStorage = () => {
    
    localStorage.setItem( 'state', JSON.stringify(state) );

};

/**
 * This function filter all the todos.
 * @param {String} filter 
 * @returns {Array} Returns a new array with the filter applied.
 */
const getTodos = ( filter = Filters.All ) => {
    switch( filter ) {
        case Filters.All:
            return [...state.todos];
        case Filters.Completed:
            return state.todos.filter( todo =>  todo.done ); // Case for done === True
        case Filters.Pending:
            return state.todos.filter( todo =>  !todo.done ); // Case for done === False
        default:
            throw new Error(`Option ${ filter } is not valid.`);
    };
};

/**
 * This function add a new todo to the list.
 * @param {String} description 
 */
const addTodo = ( description ) => {

    if (!description) throw new Error("Description is required");
    state.todos.push(new Todo(description));

    saveStateToLocalStorage();

};

/**
 * This function change the toggle from true to false or viceversa.
 * @param {String} todoId 
 */
const toggleTodo = ( todoId ) => {
    state.todos = state.todos.map( todo => {
        if ( todo.id === todoId ) {
            todo.done = !todo.done;
        }
        return todo;
    });

    saveStateToLocalStorage();

};

/**
 * This function delete the selected todo.
 * @param {String} todoId 
 */
const deleteTodo = ( todoId ) => {
    state.todos = state.todos.filter( todo => todo.id !== todoId );
    saveStateToLocalStorage();

};

/**
 * This function returns a new array with all the completed todos.
 * @param {String} todoId 
 */
const deleteCompleted = () => {
    state.todos = state.todos.filter( todo => !todo.done );
    saveStateToLocalStorage();

};

/**
 * 
 * @param {Filters} newFilter 
 */
const setFilter = (newFilter = Filters.All) => {
    state.filter = newFilter;
    saveStateToLocalStorage();

};

const getCurrentFilter = () => {
    return state.filter;
};

export default {
    initStore,
    loadStore,
    addTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    getCurrentFilter,
    getTodos,
    deleteCompleted,
};