import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';

import { NgForm } from '@angular/forms';
import { Itodo } from '../shared/models/todos';
import { TodoService } from '../shared/serivce/todo.service';






@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnChanges {

  @Output() emitNewTodo = new EventEmitter<Itodo>()
  @Output() emitUpdatedTodo = new EventEmitter<Itodo>()
  isInEditMode : boolean = false
  @ViewChild('todoForm') todoForm!: NgForm
  @Input() getEditObj!: Itodo
  constructor(
    private todoService : TodoService
  ) { }


  ngOnInit(): void {
  }

   ngOnChanges(changes: SimpleChanges): void {
    if (changes['getEditObj'].currentValue) {
      this.isInEditMode = true
      this.todoForm.form.patchValue(this.getEditObj)
    }
  }


  onTodoAdd(){
    if(this.todoForm.valid){
      let todo : Itodo = {
        ...this.todoForm.value,
        todoId : this.todoService.uuid()
      }
      this.emitNewTodo.emit(todo)
      this.todoForm.reset()
    }
  }


  onTodoUpdate() {
    if (this.todoForm.valid) {
      let UPDATED_OBJ: Itodo = {
        ...this.todoForm.value,
        todoId: this.getEditObj.todoId
      }
      this.emitUpdatedTodo.emit(UPDATED_OBJ)
      this.todoForm.reset()
      this.isInEditMode = false
    }
}
}