import { Component, OnInit } from '@angular/core';
import { Itodo } from '../shared/models/todos';
import { SnackBarService } from '../shared/serivce/sanckBar.service';


@Component({
  selector: 'app-todo-dashborad',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todosArr: Array<Itodo> = [
    {
      todoItem: 'JavaScript',
      todoId: '123',
      isCompleted: true
    },
    {
      todoItem: 'TypeScript',
      todoId: '124',
      isCompleted: false
    },
    {
      todoItem: 'Angular',
      todoId: '125',
      isCompleted: true
    },
    {
      todoItem: 'NodeJS',
      todoId: '126',
      isCompleted: false
    }
  ]
  editTodoObj !: Itodo
  constructor(
    private snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
  }

  getNewTodo(todo: Itodo) {
    this.todosArr.push(todo)
    this.snackBar.openSnackBar(
      `The todoItem ${todo.todoItem} added successfully !!!`
    )
  }


  getRemoveId(removeId: string) {
    let getIndex = this.todosArr.findIndex(
      todo => todo.todoId === removeId
    )
    let removedTodo = this.todosArr.splice(getIndex, 1)
    this.snackBar.openSnackBar(
      `The todoItem ${removedTodo[0].todoItem} removed successfully !!!`
    )
  }

  getEditTodo(editTodo: Itodo) {
    this.editTodoObj = editTodo
  }


  getUpdatedTodo(updatedTodo: Itodo) {
    let GET_INDEX = this.todosArr.findIndex(
      t => t.todoId === updatedTodo.todoId
    )
    this.todosArr[GET_INDEX] = updatedTodo
    this.snackBar.openSnackBar(
      `The todoItem ${updatedTodo.todoItem} updated successfully !!!`
    )
  }
}