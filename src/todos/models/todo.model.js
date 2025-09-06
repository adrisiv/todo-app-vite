import { v4 as uuid } from 'uuid';

export class Todo {

    /**
     * 
     * @param {String} description 
     */

    
    constructor( description ) {
        this.id = uuid(); // Task ID using 'uuid' to create a specific ID for each description.
        this.description = description; // Task description
        this.done = false; // Task is done or not
        this.createdAt = new Date(); // Creation date.
    }

};